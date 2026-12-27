import { parseChoice, formatChoice } from './choice.js';
import { deleteCookie } from './clean.js';
import { readCookies, writeCookie } from './cookies.js';

const DAY = 86400;

// Keeps the choice in a first-party cookie or in local storage. What the browser refuses to store lasts for this page only.
export function createStore({ id, type, domain }, win) {
  const name = 'fwcc_' + id;
  let memory = null;

  const cookies = () => readCookies(win).split('; ').filter((part) => part.indexOf(name + '=') === 0).map((part) => part.slice(name.length + 1));

  function fromCookie() {
    const found = cookies().map(parseChoice).filter(Boolean);
    // The same name can exist for other domains and paths, and another subdomain can have set it. Of two different ones nobody can tell
    // which is the visitor's, so none counts.
    return found.length && found.every((choice) => formatChoice(choice) === formatChoice(found[0])) ? found[0] : null;
  }

  function toCookie(choice, days, forDomain) {
    writeCookie(win, name + '=' + formatChoice(choice) + '; Path=/; Max-Age=' + Math.round(days * DAY) + '; SameSite=Lax'
      + (forDomain ? '; Domain=' + forDomain : '') + (win.location.protocol === 'https:' ? '; Secure' : ''));
  }

  function forget() {
    try {
      deleteCookie(name, {}, win);
    } catch (e) {
      // no cookies here
    }
    try {
      win.localStorage.removeItem(name);
    } catch (e) {
      // no local storage here
    }
  }

  // Everything stored under our name, whatever domain or storage the owner had set for it.
  function traces() {
    const found = [];
    try {
      found.push(...cookies());
    } catch (e) {
      // no cookies here
    }
    try {
      found.push(...[win.localStorage.getItem(name)].filter((value) => typeof value === 'string'));
    } catch (e) {
      // no local storage here
    }
    return found;
  }

  function load() {
    try {
      return type === 'cookie' ? fromCookie() : type === 'local' ? parseChoice(win.localStorage.getItem(name)) : null;
    } catch (e) {
      return null; // storage is blocked
    }
  }

  function save(choice, days) {
    try {
      if (type === 'cookie') {
        toCookie(choice, days, domain);
        if (domain && !load()) {
          toCookie(choice, days, ''); // the page is on another domain than the configured one
        }
      } else if (type === 'local') {
        win.localStorage.setItem(name, formatChoice(choice));
      }
    } catch (e) {
      // storage is blocked or full
    }
  }

  return {
    name,
    read: () => load() || memory,
    write(choice, days) {
      if (type !== 'memory') {
        save(choice, days);
        // An older choice elsewhere must not come back when this one ends sooner. Only then everything goes first: another window that looks
        // at the wrong moment would see no choice at all.
        if (traces().join() !== formatChoice(choice)) {
          forget();
          save(choice, days);
        }
      }
      const kept = load();
      memory = kept && formatChoice(kept) === formatChoice(choice) ? null : choice;
    },
  };
}
