// What the check finds on one page. It looks at addresses, at the names of cookies and storage entries and at how elements are marked, never at what they hold.

import { nameMatcher } from '../src/clean.js';
import { readCookies } from '../src/cookies.js';
import { addressMatcher, isSameSite, parse, shorten } from './addresses.js';

const TOLERANCE = 500; // ms: what a service loads right at its consent
const MAX = 5; // addresses and names per finding
const MAX_LIST = 30;
const FILE = /\/fwcc_([a-z0-9]{12})\.js(?:[?#]|$)/;
const MATOMO = /\/(fwcc_\w+\.js|(matomo|piwik)\.(js|php))$/; // the files without which the banner or Matomo does not work
const OURS = /^(fwcc_|fw-check|mtm_|piwik_ignore|matomo_ignore|_pk_testcookie)/;
const RUNS = /^(|module|(text|application)\/(x-)?(java|ecma|j|live)script)$/i; // types of scripts the browser runs

// covered: templates that the banner has under another name, each with the services that stand for it, as an earlier page has shown
export function createPage(data, win, changed, covered = {}) {
  const doc = win.document;
  const findings = new Map();
  const hosts = new Set();
  const names = new Set();
  const seen = new WeakSet(); // elements
  const allowedAt = new Map(); // service => since when it may run, in the time of this page
  const prepare = (list) => list.map((entry) => ({ ...entry, isAt: addressMatcher(entry.addresses), stores: (entry.storage || []).map((s) => ({ type: s.type, size: s.name.length, isIt: nameMatcher(s), domain: (s.domain || '').replace(/^\./, '') })) }));
  const services = prepare(data.services);
  const known = prepare(data.known);
  const tools = prepare(data.tools);
  const own = parse(data.source || '', doc.baseURI);
  const members = (target) => services.filter((s) => s.id === target || (s.category === target && !services.some((other) => other.id === target)));
  const marked = () => [...doc.querySelectorAll('[data-fw-consent]')];
  const api = () => (win.fwConsent && typeof win.fwConsent.isGranted === 'function' ? win.fwConsent : null);

  function add(kind, entry, detail) {
    const key = kind + ' ' + (entry ? entry.id : '');
    if (!findings.has(key)) {
      findings.set(key, { kind, id: entry ? entry.id : '', name: entry ? entry.name : '', details: [] });
      changed();
    }
    const { details } = findings.get(key);
    if (detail && details.length < MAX && details.indexOf(detail) < 0) {
      details.push(detail);
      changed();
    }
  }

  function note(list, text) {
    if (text && list.size < MAX_LIST && !list.has(text)) {
      list.add(text);
      changed();
    }
  }

  // "Load once" at a placeholder is a consent as well, though none that lasts.
  const isOnce = (service) => marked().some((el) => el.hasAttribute('data-fw-src') && el.hasAttribute('src') && members(el.getAttribute('data-fw-consent')).indexOf(service) >= 0);
  const isEarly = (service, time) => service.optional && !service.exempt && !(allowedAt.get(service.id) <= time + TOLERANCE) && !isOnce(service);
  // Several services can share an address or a cookie: then none of them is wrong as long as one of them may run.
  const judge = (some, time, detail) => some.length > 0 && some.every((s) => isEarly(s, time)) && add('early', some[0], detail);
  const miss = (template, time, detail) => {
    readMarks(); // the element that is marked for it may be newer than the last look
    const mine = services.filter((s) => (covered[template.id] || []).indexOf(s.id) >= 0);
    if (mine.length) {
      judge(mine, time, detail);
    } else {
      add('unlisted', template, detail);
    }
  };
  const isUndecided = () => !services.some((s) => s.optional && allowedAt.has(s.id));

  function loaded(address, time) {
    const url = parse(address, doc.baseURI);
    const tool = url && tools.find((t) => t.isAt(url)); // some of them come from the website itself
    if (tool) {
      add('tool', { id: tool.name, name: tool.name }, url.hostname);
    }
    if (!url || tool || (own && url.host === own.host)) {
      return;
    }
    const mine = services.filter((s) => s.isAt(url));
    const template = known.find((t) => t.isAt(url));
    if (mine.length) {
      judge(mine, time, shorten(url));
    } else if (template) {
      miss(template, time, shorten(url));
    } else if (!isSameSite(url.hostname, win.location.hostname) && isUndecided()) {
      note(hosts, url.hostname);
    }
  }

  // Whose name this is: those with the longest pattern that fits.
  function ownersOf(list, type, name) {
    const host = win.location.hostname;
    const fits = (s) => s.type === type && (!s.domain || host === s.domain || host.endsWith('.' + s.domain)) && s.isIt(name);
    const sizes = list.map((entry) => Math.max(0, ...entry.stores.filter(fits).map((s) => s.size)));
    const best = Math.max(0, ...sizes);
    return best ? list.filter((entry, i) => sizes[i] === best) : [];
  }

  function stored(type, name) {
    if (!name || OURS.test(name)) {
      return;
    }
    const now = win.performance.now();
    const mine = ownersOf(services, type, name); // what the banner says comes first
    const [template] = ownersOf(known, type, name);
    if (mine.length) {
      judge(mine, now, name);
    } else if (template) {
      miss(template, now, name);
    } else if (isUndecided()) {
      note(names, name);
    }
  }

  function readStorage() {
    const each = (type, read) => {
      try {
        read().forEach((name) => stored(type, name));
      } catch (e) {
        // the browser refuses to tell
      }
    };
    each('cookie', () => readCookies(win).split('; ').map((c) => c.split('=')[0]));
    each('local', () => Object.keys(win.localStorage));
    each('session', () => Object.keys(win.sessionStorage));
  }

  function readMarks() {
    marked().forEach((el) => {
      const target = el.getAttribute('data-fw-consent');
      const needed = members(target);
      const entry = { id: target.slice(0, 60), name: needed.length === 1 ? needed[0].name : target.slice(0, 60) };
      const url = parse(el.getAttribute('data-fw-src') || el.getAttribute('src') || '', doc.baseURI);
      if (!needed.length) {
        add('target', entry);
        return;
      }
      // an element with the address of this template is marked for a service
      known.filter((t) => url && t.isAt(url)).forEach((t) => { covered[t.id] = [...new Set((covered[t.id] || []).concat(needed.map((s) => s.id)))]; });
      const isScript = el.localName === 'script' && el.getAttribute('type') !== 'text/plain';
      const isFrame = el.localName === 'iframe' && !el.hasAttribute('data-fw-src');
      if (needed.some((s) => s.optional) && (isScript || isFrame)) {
        add('mark', entry);
      }
    });
  }

  // Also what a blocker in the browser keeps from loading still stands in the page. A script of another type waits, or belongs to nobody any more.
  function readElements() {
    doc.querySelectorAll('script[src],iframe[src],img[src],link[rel~="stylesheet"][href]').forEach((el) => {
      if (!seen.has(el) && (el.localName !== 'script' || RUNS.test(el.getAttribute('type') || ''))) {
        seen.add(el);
        loaded(el.getAttribute('src') || el.getAttribute('href'), win.performance.now());
      }
    });
  }

  function readCode() {
    const scripts = [...doc.querySelectorAll('script')];
    const files = scripts.filter((s) => FILE.test(s.getAttribute('src') || ''));
    if (files.length > 1) {
      add('twice', null);
    }
    files.forEach((s) => {
      const [, id] = FILE.exec(s.getAttribute('src'));
      const mark = (/#([a-z0-9]{8})$/.exec(s.getAttribute('src')) || [])[1];
      if (id === data.banner && mark && mark !== data.code) {
        add('code', null);
      }
      const inline = scripts.find((other) => !other.hasAttribute('src') && other.text.indexOf('fwcc_' + id + '.js') >= 0);
      // without the block the line itself stands in the page; what a tag manager adds says nothing about the page
      const code = inline || (s.async ? null : s);
      if (code && doc.body && doc.body.contains(code)) {
        add('body', null);
      }
    });
    const layer = Array.isArray(win.dataLayer) ? win.dataLayer : [];
    const first = layer.findIndex((e) => e && ((e[0] === 'consent' && e[1] === 'default')));
    const start = layer.findIndex((e) => e && (e[0] === 'config' || e.event === 'gtm.js'));
    if (start >= 0 && start < first) {
      add('google', null);
    }
  }

  // The decision counts, not whether a service is running yet: its first files load before it is.
  function readConsent(since) {
    const banner = api();
    const granted = (banner && banner.getChoice().granted) || [];
    services.forEach((s) => {
      if (banner && !allowedAt.has(s.id) && (granted.indexOf(s.id) >= 0 || banner.isGranted(s.id) === true)) {
        allowedAt.set(s.id, since);
      }
    });
  }

  function look() {
    readConsent(win.performance.now());
    readMarks();
    readElements();
    readStorage();
    readCode();
  }

  function start() {
    const banner = api();
    // a decision from an earlier page, or one that was faster than this script
    readConsent(Math.max(0, ((banner && banner.getChoice().time) || 0) * 1000 - win.performance.timeOrigin));
    ['change', 'granted'].forEach((name) => doc.addEventListener('fwconsent:' + name, () => readConsent(win.performance.now())));
    doc.addEventListener('securitypolicyviolation', (e) => {
      const url = e.disposition !== 'report' && parse(e.blockedURI);
      const service = url && services.find((s) => s.isAt(url));
      // a browser may name only the host
      const isMatomo = url && own && url.host === own.host && (MATOMO.test(url.pathname) || (url.pathname === '/' && own.host !== win.location.host));
      if (service || isMatomo) {
        add('policy', service || null, shorten(url));
      }
    });
    try {
      new win.PerformanceObserver((list) => list.getEntries().forEach((e) => loaded(e.name, e.startTime))).observe({ type: 'resource', buffered: true });
    } catch (e) {
      win.performance.getEntriesByType('resource').forEach((entry) => loaded(entry.name, entry.startTime));
    }
    look();
  }

  // An app shows another page without loading one: what still stands there is found again.
  function turn() {
    [findings, hosts, names].forEach((list) => list.clear());
  }

  return { start, look, turn, result: () => ({ findings: [...findings.values()], hosts: [...hosts], names: [...names] }) };
}
