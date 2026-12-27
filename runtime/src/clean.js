// Deletes what a service stored in the browser: cookies, local and session storage, IndexedDB.
// A script cannot delete HttpOnly cookies or cookies of other domains.

import { readCookies, writeCookie } from './cookies.js';

const MAX_NAME = 128; // a longer name is left alone by a regular expression: matching it could take long

// The parts of a pattern between its stars, one after the other. No regular expression: those can take minutes on a crafted name.
function fits(name, parts) {
  const last = parts.length - 1;
  const [start, end] = [parts[0], parts[last]];
  if (!last) {
    return name === start;
  }
  if (name.length < start.length + end.length || name.slice(0, start.length) !== start || !name.endsWith(end)) {
    return false;
  }
  let at = start.length;
  for (const part of parts.slice(1, last)) {
    const found = name.indexOf(part, at);
    if (found < 0) {
      return false;
    }
    at = found + part.length;
  }
  return at <= name.length - end.length;
}

export function nameMatcher(entry) {
  const pattern = entry && entry.name;
  if (!pattern) {
    return () => false;
  }
  if (entry.match === 'exact') {
    return (name) => name === pattern;
  }
  try {
    if (entry.match === 'regex') {
      const regex = new RegExp(pattern);
      return (name) => name.length <= MAX_NAME && regex.test(name);
    }
    if (entry.match === 'wildcard' && /[^*]/.test(pattern)) {
      const parts = pattern.split('*');
      return (name) => fits(name, parts);
    }
  } catch (e) {
    // a broken pattern matches nothing
  }
  return () => false;
}

function attempt(fn) {
  try {
    return fn();
  } catch (e) {
    return undefined;
  }
}

// '' for the host itself, then the host and its parents as cookie domains
export function parentDomains(host) {
  const parts = host.split('.');
  const domains = [''];
  // the browser ignores public suffixes such as "co.uk" by itself; an IP address or "localhost" has no parent
  if (parts.length > 1 && !/^[\d.]+$/.test(host)) {
    for (let i = 0; i < parts.length - 1; i++) {
      domains.push('.' + parts.slice(i).join('.'));
    }
  }
  return domains;
}

function parentPaths(pathname) {
  const paths = ['/'];
  let path = '';
  pathname.split('/').filter(Boolean).slice(0, 8).forEach((part) => {
    path += '/' + part;
    paths.push(path, path + '/');
  });
  return paths;
}

// Without domain and path in the entry: under every one a script of this page could have used. within: under those of these domains only.
export function deleteCookie(name, entry, win, within) {
  const secure = win.location.protocol === 'https:' ? '; Secure' : '';
  const given = entry.domain || entry.path;
  const domains = given ? [entry.domain] : within || parentDomains(win.location.hostname);
  const paths = given ? [entry.path || '/'] : parentPaths(win.location.pathname);
  domains.forEach((domain) => paths.forEach((path) => {
    const gone = name + '=; Path=' + path + (domain ? '; Domain=' + domain : '') + '; Max-Age=0' + secure;
    writeCookie(win, gone);
    if (secure) {
      writeCookie(win, gone + '; Partitioned'); // the browser keeps such a cookie apart from others of the same name
    }
  }));
}

function keysOf(storage) {
  const keys = [];
  for (let i = 0; i < storage.length; i++) {
    keys.push(storage.key(i));
  }
  return keys;
}

// entries: the lists of the services that are off; keep: the lists of the services that are on. The own choice (fwcc_...) always stays.
// within: the domains under which a cookie may go, by its name; null: all. Another website below the same domain can have cookies there.
// Resolves when done, never rejects.
export function cleanStorage(entries, keep, win, within = () => null) {
  const list = (entries || []).filter(Boolean);
  const waiting = [];
  const each = (type, names, remove) => {
    const mine = list.filter((entry) => entry.type === type);
    if (!mine.length) {
      return;
    }
    const kept = (keep || []).filter((entry) => entry && entry.type === type).map(nameMatcher);
    names().forEach((name) => {
      if (name && !/^fwcc_/.test(name) && !kept.some((matches) => matches(name))) {
        mine.filter((entry) => nameMatcher(entry)(name)).forEach((entry) => remove(name, entry));
      }
    });
  };

  attempt(() => each('cookie', () => readCookies(win).split('; ').map((c) => c.split('=')[0]), (name, entry) => deleteCookie(name, entry, win, within(name))));
  attempt(() => each('local', () => keysOf(win.localStorage), (name) => win.localStorage.removeItem(name)));
  attempt(() => each('session', () => keysOf(win.sessionStorage), (name) => win.sessionStorage.removeItem(name)));
  attempt(() => {
    const drop = (name) => attempt(() => win.indexedDB.deleteDatabase(name));
    const exact = list.filter((entry) => entry.type === 'indexeddb' && entry.match === 'exact').map((entry) => entry.name);
    each('indexeddb', () => exact, drop);
    if (list.some((entry) => entry.type === 'indexeddb' && entry.match !== 'exact') && win.indexedDB.databases) {
      waiting.push(win.indexedDB.databases().then((found) => each('indexeddb', () => found.map((db) => db.name).filter((n) => exact.indexOf(n) < 0), drop)));
    }
  });
  return Promise.all(waiting).catch(() => {});
}
