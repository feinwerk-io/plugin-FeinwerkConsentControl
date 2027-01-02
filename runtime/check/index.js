// Checks a website in the browser of its owner, who has opened it from Matomo with a sign in the address. The banner loads this file only then, and Matomo hands it out only for a valid sign.
// Nothing goes to a server: the findings are shown on the page and told to the page of Matomo that has opened this tab.

import { cleanStorage, deleteCookie, nameMatcher } from '../src/clean.js';
import { readCookies } from '../src/cookies.js';
import { createMemory } from './memory.js';
import { createPage } from './page.js';
import { createPanel } from './panel.js';
import { parse } from './addresses.js';

const PREFIX = 'fw-check-';
// Behind the sign in the name of the tab: what is gone already. It only goes up, so no page loads more than twice.
const FORGOTTEN = '-1'; // the choice
const CLEANED = '-2'; // the traces of earlier visits as well
const EVERY = 1000;
const PATIENCE = 2000; // ms: the browser may never answer when asked for its databases
const IS_PAGE = /(^|\/)[^/.]*$|\.(x?html?|[ps]html|php\d?|aspx?|jspx?|cfm|cgi|do)$/i; // what does not look like one may be a file, and a file has no banner

export function start(data, reload = () => window.location.reload()) {
  const win = window;
  const doc = win.document;
  const source = doc.currentScript ? doc.currentScript.src : '';
  const sign = (/[?&]fwcc_check=(\w+)/.exec(source) || [])[1];
  if (!sign || win.fwCheckRuns) {
    return;
  }
  win.fwCheckRuns = true;
  const mark = PREFIX + sign;
  const banner = win.fwConsent && typeof win.fwConsent.getChoice === 'function' ? win.fwConsent : null;
  const choice = () => (banner ? banner.getChoice() : {});
  const own = choice().banner;
  // A sign counts for one banner. On a website with another one nothing is deleted and nothing about it is told but this: the sign may come from somebody who has no say there.
  const isOther = own !== data.banner;
  const address = () => win.location.origin + (isOther ? '' : win.location.pathname);
  const opener = data.openedFrom ? win.opener : null;
  // Only Matomo itself can read it, and only Matomo knows the sign.
  const post = (message) => {
    try {
      opener.postMessage({ fwCheck: mark, ...message }, data.openedFrom);
    } catch (e) {
      // it is closed, or the website keeps its tabs apart
    }
  };

  // What stands behind # would end up in bookmarks.
  if (win.location.hash.indexOf('#' + PREFIX) === 0) {
    win.history.replaceState(win.history.state, '', win.location.pathname + win.location.search);
  }

  const cookies = () => readCookies(win).split('; ').map((c) => c.split('=')[0]);

  // The choice of an earlier visit, so that this one starts as a new visitor does.
  function forget() {
    const name = 'fwcc_' + data.banner;
    try {
      const found = cookies().indexOf(name) >= 0 || win.localStorage.getItem(name) !== null;
      deleteCookie(name, {}, win);
      win.localStorage.removeItem(name);
      return found;
    } catch (e) {
      return false; // the browser stores nothing here
    }
  }

  // Traces of an earlier visit would look like those of a service that did not wait.
  function clean() {
    const entries = [].concat(...data.services.filter((s) => s.optional).concat(data.known).map((s) => s.storage)).filter((s) => !s.domain || win.location.hostname.endsWith(s.domain.replace(/^\./, '')));
    let found = false;
    try {
      const matchers = entries.filter((s) => s.type === 'cookie').map(nameMatcher);
      found = cookies().some((n) => matchers.some((matches) => matches(n)));
    } catch (e) {
      // as above
    }
    const cleaning = cleanStorage(entries, [].concat(...data.services.filter((s) => !s.optional).map((s) => s.storage)), win);
    return Promise.race([cleaning, new Promise((resolve) => setTimeout(resolve, PATIENCE))]).then(() => found);
  }

  // Loads the page anew when the tab remembers what is gone already; else this would never end.
  function again(stage) {
    win.name = mark + stage;
    const isKept = win.name === mark + stage;
    if (isKept) {
      hello();
      reload();
    }
    return isKept;
  }

  function check() {
    const memory = createMemory(win);
    let isHeard = false; // the page of Matomo is still there
    let isOver = false;
    let changed = true;
    let next = null;
    let timer = 0;
    const covered = memory.covered();
    const page = createPage({ ...data, source }, win, () => { changed = true; }, covered);
    const optional = data.services.filter((s) => s.optional).map((s) => s.id);

    function end() {
      clearInterval(timer);
      timer = 0;
      isOver = true;
      post({ type: 'end' });
      memory.forget();
      win.name = '';
      panel.remove();
      win.close(); // only a tab that Matomo has opened
    }
    const script = doc.querySelector('script[nonce]');
    const panel = createPanel({ win, texts: data.texts, nonce: script && script.nonce, memory, end, accept: () => banner.acceptAll() });

    // First without consent, then with it: some services load only then.
    function step() {
      const { status, granted = [] } = choice();
      if (isOther || !optional.length) {
        return { text: isOther ? '' : 'open' };
      }
      if (status === 'ask' && panel.isAsking()) {
        return { text: 'step0' };
      }
      return { text: granted.length ? 'step2' : 'step1', canAccept: optional.some((id) => granted.indexOf(id) < 0) };
    }

    let url = address();
    const report = (result) => {
      const now = memory.keep(url, result);
      if (now) {
        post({ type: 'page', page: now });
      }
      memory.setCovered(covered);
      changed = false;
    };
    const tell = () => {
      report(isOther ? { findings: [{ kind: 'other', id: own, name: own, details: [] }], hosts: [], names: [] } : page.result());
    };
    const show = () => {
      panel.show(memory.all(), isOver ? { text: '', connection: 'expired' } : { ...step(), connection: isHeard ? 'both' : 'alone' });
    };

    win.addEventListener('message', (e) => {
      if (opener && e.source === opener && e.origin === data.openedFrom && e.data && e.data.fwCheck === PREFIX && e.data.type === 'welcome') {
        isHeard = true;
        show();
      }
    });
    hello();
    doc.addEventListener('click', (e) => {
      const link = e.composedPath().find((el) => el.localName === 'a' && el.href);
      const to = link && parse(link.href, doc.baseURI);
      const isHere = to && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !link.hasAttribute('download') && /^(|_self|_top|_parent)$/i.test(link.target) && IS_PAGE.test(to.pathname);
      next = isHere ? { url: to.origin + to.pathname, time: Date.now() } : null;
    }, true);
    win.addEventListener('pagehide', () => {
      if (timer && !isOther) {
        page.look();
        tell();
      }
      if (timer) {
        post({ type: 'leave', next: !isOther && next && Date.now() - next.time < 10000 ? next.url : '' });
      }
    });

    if (!isOther) {
      page.start();
      doc.addEventListener('fwconsent:change', show);
    }
    tell();
    show();
    panel.makeWay();
    timer = setInterval(() => {
      panel.makeWay();
      if (!isOther) {
        if (url !== address()) { // an app shows another page without loading one
          if (changed) {
            tell();
          }
          page.turn();
          url = address();
          changed = true;
        }
        page.look();
      }
      if (changed) {
        tell();
      }
      show();
    }, EVERY);
    // Then Matomo hands out the script no more.
    setTimeout(() => {
      if (timer) {
        clearInterval(timer);
        timer = 0;
        isOver = true;
        win.name = '';
        show();
      }
    }, data.seconds * 1000);
  }

  // Right away, also when the page is loaded anew for cleaning: the banner is there. When somebody came to this page and from where, both tell whether the page before had one.
  const hello = () => post({ type: 'hello', started: Math.round(win.performance.timeOrigin), from: isOther ? '' : doc.referrer.replace(/[?#].*$/, '') });

  if (isOther) {
    check();
    return;
  }
  // The name of the tab stays on all pages of the website.
  const stage = win.name === mark + CLEANED ? 2 : win.name === mark + FORGOTTEN ? 1 : 0;
  if (stage === 2) {
    check();
    return;
  }
  // services are still running that had the consent, and would write again what is deleted now
  if (stage === 0 && forget() && again(FORGOTTEN)) {
    return;
  }
  clean().then((found) => {
    if (found && again(CLEANED)) {
      return;
    }
    win.name = mark + CLEANED;
    check();
  });
}
