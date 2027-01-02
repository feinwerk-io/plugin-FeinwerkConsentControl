import { createStore } from './store.js';
import { createEngine } from './engine.js';
import { createSignals } from './signals.js';
import { createBlocker } from './blocker.js';
import { createBanner } from './banner.js';
import { cleanStorage } from './clean.js';
import { loadScript } from './loader.js';
import { watchPages } from './pages.js';
import { createRegion } from './region.js';
import { createVisits } from './visits.js';
import { createConversions } from './conversions.js';
import { createOpening } from './opening.js';

const SCRIPT_TIMEOUT = 10000;
const VISIT = 30 * 60000; // a visit ends for Matomo after half an hour without a request
// the exceptions of a banner, see region.js
const BINDING = 'us-gpc'; // a law makes the signal of the browser binding
const EXEMPT = 'fr-cnil'; // the CNIL lets Matomo measure without consent
const UNDRAWN = 200; // ms, after that a browser that draws nothing keeps nobody waiting
const CALLS = ['show', 'showSettings', 'hide', 'isGranted', 'getChoice', 'acceptAll', 'rejectAll', 'grant', 'revoke', 'whenGranted', 'on', 'off', 'hooks', 'code', 'setLanguage'];

function randomId(win) {
  try {
    const bytes = win.crypto.getRandomValues(new Uint8Array(16));
    return win.btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').slice(0, 22);
  } catch (e) {
    return ''; // no good randomness, no id
  }
}

function isUsable(config) {
  return !!config && config.format === 1 && Array.isArray(config.services) && Array.isArray(config.categories) && !!config.texts && !!config.texts[config.defaultLanguage];
}

export function start(config) {
  const win = window;
  const doc = win.document;
  // not just anything: an element with the id "fwConsent" is found under this name as well
  if (win.fwConsent && !Array.isArray(win.fwConsent) && typeof win.fwConsent.push === 'function') {
    return; // the page already has a banner
  }
  const preview = !!config && Object.prototype.hasOwnProperty.call(config, 'preview') && config.preview; // not what a script has put on all objects
  // <img name="currentScript"> would shadow document.currentScript
  const script = doc.currentScript instanceof win.HTMLScriptElement ? doc.currentScript : null;
  // the address this very script came from works for the visitor; the one in the configuration may be an internal one
  const from = script && /^(https?:\/\/.*\/)js\/fwcc_[a-z0-9]+\.js(?:[?#]|$)/.exec(script.src);
  const mark = from && (/#([a-z0-9]{8})$/.exec(script.src) || [])[1]; // says which code the page has; the browser does not send it with the address
  const signals = createSignals(preview ? {} : config || {}, win, from && from[1] + 'matomo.php', () => {
    sync(); // another tab may have decided meanwhile, or the choice is gone
    engine.recheck();
  });
  signals.prepare();
  if (!isUsable(config)) {
    return; // nothing starts, everything stays blocked
  }

  // Loaded by another script, e.g. a tag manager: the nonce of the page's head. null: the page uses nonces, but which one is valid
  // cannot be told, so scripts of the page stay blocked.
  const withNonce = (root) => [...(root ? root.querySelectorAll('script') : [])].find((el) => el.nonce);
  const nonce = (script && script.nonce) || (withNonce(doc.head) || {}).nonce || (withNonce(doc) ? null : '');
  const endpoint = from ? from[1] + 'matomo.php' : config.endpoint;
  const queue = Array.isArray(win.fwConsent) ? win.fwConsent : [];
  const code = { loaded: false, loading: null };
  const warn = (message, error) => win.console && win.console.warn('[fwConsent] ' + message, error || '');
  const attempt = (fn) => {
    try {
      return fn();
    } catch (e) {
      return warn('a call failed', e);
    }
  };
  let banner = null;
  let decidedAt = 0; // on this page
  let starting = 0;

  function report(choice, trigger, isWithdrawal) {
    decidedAt = Date.now();
    if (!config.proof || preview) {
      return;
    }
    attempt(() => {
      const record = { b: config.id, v: config.version, t: choice.time, k: choice.kind, g: 0, l: banner.language(), s: trigger };
      if (choice.id) {
        record.i = choice.id;
      }
      if (isWithdrawal) {
        record.w = 1;
      }
      if (mark) {
        record.c = mark; // Matomo tells the owner when a page still has older code
      }
      // Old versions of Prototype change how lists are written, so this one is written by hand; an identifier needs no escaping.
      const text = JSON.stringify(record).replace('"g":0', () => '"g":[' + choice.granted.map((id) => '"' + id + '"').join() + ']');
      // ping: while the plugin is switched off, Matomo makes no visit of it
      const body = new URLSearchParams({ idsite: config.idSite, rec: 1, ping: 1, send_image: 0, fwcc: text });
      if (!win.navigator.sendBeacon || !win.navigator.sendBeacon(endpoint, body)) {
        win.fetch(endpoint, { method: 'POST', body, keepalive: true, mode: 'no-cors', credentials: 'omit' }).catch(() => {});
      }
    });
  }

  function loadCode() {
    if (!code.loading) {
      if (!config.codeUrl) {
        return Promise.reject(new Error('own code is switched off in Matomo'));
      }
      const url = from ? from[1] + config.codeUrl.replace(/^.*\/(js\/)/, '$1') : config.codeUrl;
      code.loading = loadScript(url, { win, document: doc, nonce, own: true }, SCRIPT_TIMEOUT).then(() => {
        if (!code.loaded) {
          throw new Error('the code belongs to another version');
        }
      });
    }
    return code.loading;
  }

  // Exceptions from the rule for everybody. Matomo says which of them count at the place of this visitor.
  const { matomo } = config;
  const hasExemption = (hybrid) => !!matomo && (matomo.mode === 'cookieless' || !hybrid); // where it waits for the consent, Matomo would take every visit for one with consent
  const hasSignal = () => (preview ? region.has(BINDING) : win.navigator.globalPrivacyControl === true);
  const isRefused = () => hasSignal() && (config.gpc === 'reject' || region.has(BINDING)); // the signal counts, nobody is asked
  // Whoever is not asked reads nothing about being measured without consent, and is not measured that way.
  const rules = (config.regions || []).filter((rule) => rule !== EXEMPT || (hasExemption(matomo && matomo.hybrid) && (preview || config.gpc !== 'reject' || !hasSignal())));
  const region = createRegion({ rules, endpoint, idSite: config.idSite, known: preview ? config.place || {} : null }, win);
  const isExempt = () => region.has(EXEMPT) && hasExemption(region.isHybrid()) && !isRefused();
  if (rules.indexOf(EXEMPT) < 0) {
    signals.exempt(false, false); // nobody will ask Matomo about it
  }

  // Whether advertising networks may get what Matomo measures of this visitor; undefined: not known yet. Not what it counts under the exemption, which is for the owner of
  // the website alone: no as long as Matomo has not said whether it applies here, because Matomo measures meanwhile. And nothing once it waits for the consent again: a later
  // withdrawal for a network could not reach the server.
  function mayPass() {
    const isAllowed = matomo ? engine.answer(matomo.service) : true;
    if (isAllowed !== false) {
      return isAllowed;
    }
    return matomo.mode === 'cookieless' && (rules.indexOf(EXEMPT) < 0 || (region.isSettled() && !isExempt()));
  }

  // what other plugins of this Matomo want to hear about the choice
  function tellOthers() {
    if (conversions) {
      conversions(false);
    }
    if (visits) {
      visits.check();
    }
  }

  const nothing = () => Promise.resolve();
  // Resolves when the browser has drawn what has changed so far: it calls back right before it does. A page in the background is not drawn, and whoever leaves waits for nothing.
  const drawn = () => new Promise((resolve) => {
    setTimeout(resolve, UNDRAWN);
    win.addEventListener('pagehide', resolve, { once: true });
    win.requestAnimationFrame(() => setTimeout(resolve));
  });
  const engine = createEngine(config, {
    now: () => Math.floor(Date.now() / 1000),
    store: createStore({ id: config.id, type: preview ? 'memory' : config.storage.type, domain: config.storage.domain }, win),
    // an id only when the site owner chose it, and never for a refusal (see decide in engine.js)
    newId: () => (config.proof === 'id' ? randomId(win) : ''),
    // whether the signal of the browser counts as a refusal
    gpc: isRefused,
    // what Matomo has stored stays while it measures without consent
    keeps: (id) => !!matomo && id === matomo.service && (region.isSettled() ? isExempt() : rules.indexOf(EXEMPT) >= 0) && !signals.hasObjected(),
    signals(isGranted, time) {
      if (conversions && matomo && matomo.mode === 'consent' && engine.answer(matomo.service) === false) {
        conversions(true);
      }
      signals.update(isGranted, since(time));
      tellOthers();
    },
    release: (id) => blocker.release(id),
    withhold: (id) => blocker.withhold(id),
    clean: preview ? nothing : (off, on) => cleanStorage(off, on, win, signals.reach),
    loadScript: preview ? nothing : (url) => loadScript(url, { win, document: doc, nonce }, SCRIPT_TIMEOUT),
    loadCode: preview ? nothing : loadCode,
    report,
    warn,
    drawn,
    reload: preview ? nothing : () => win.location.reload(),
    language: () => banner.language(),
  });

  // what the visit in Matomo gets to know: banner~version~kind~services~decided at this visit. The server knows the services of a version, so only a selection names them.
  const visits = config.visits === true && !preview ? createVisits({
    choice() {
      const { status, granted } = engine.getChoice();
      const ids = status === 'known' ? granted : [];
      const kind = !ids.length ? '0' : ids.length === engine.optional().length ? 'a' : 's';
      return [config.id, config.version, kind, kind === 's' ? ids.join() : '', ids.length && Date.now() - decidedAt < VISIT ? 1 : 0].join('~');
    },
    isSending: signals.isSending,
    mayTell: signals.mayTell,
    trackers: () => win.fwConsentTrackers || [],
  }, win) : null;
  if (visits) {
    visits.start();
  }
  const conversions = config.conversions && !preview ? createConversions({
    keys: config.conversions,
    status: engine.status,
    members: engine.members,
    answer: engine.answer,
    mayPass,
    isPersonal() {
      const needed = config.google ? engine.members(config.google.map.ad_personalization) : [];
      return !config.google || (needed.length > 0 && needed.every((id) => engine.answer(id) === true));
    },
    attempt,
  }, win) : null;

  const list = (targets) => [].concat(...[].concat(targets).map(engine.members));
  // Where Matomo is always on, the banner asks nobody about it. So no choice in the banner takes back an opt-out in Matomo itself.
  const since = (time) => (config.matomo && engine.optional().indexOf(config.matomo.service) >= 0 ? time : 0);
  // Under the exemption an objection counts whatever its age: only a consent to Matomo itself takes it back.
  const optedOut = (id) => signals.optedOut(id, since(engine.getChoice().time)) || (isExempt() && id === matomo.service && signals.hasObjected());
  // An opt-out in Matomo that is newer than the choice counts as well: a decision about another service must not undo it.
  // What needs Matomo goes with it, as in the settings.
  const allowed = () => {
    const { granted } = engine.getChoice();
    const off = granted.filter(optedOut);
    for (let i = 0; i < off.length; i++) {
      off.push(...config.services.filter((s) => s.dependsOn.indexOf(off[i]) >= 0 && off.indexOf(s.id) < 0).map((s) => s.id));
    }
    return granted.filter((id) => off.indexOf(id) < 0);
  };
  // counts: whether the visitor wants to be counted without consent; undefined: they were not asked. A consent to Matomo includes it.
  const settle = (ids, trigger, counts) => {
    if (isExempt()) {
      const isWanted = ids.indexOf(matomo.service) >= 0 || counts;
      if (isWanted !== undefined && isWanted === signals.hasObjected()) {
        signals.object(!isWanted, counts === true);
      }
    }
    const done = engine.decide(ids, trigger);
    endWaiting(); // should the choice disappear, the banner asks at once
    askRegion(); // a withdrawal in France leads back to the exemption
    return done;
  };
  const decide = (ids, trigger) => {
    const done = settle(ids, trigger);
    if (banner.isOpen()) {
      banner.close();
    } else {
      banner.showOpener();
    }
    return done;
  };

  // Whether the banner asks by itself now. A quiet one never does: visitors decide where something is blocked, or in the settings. One that waits for something lets them look around first.
  let isDue = true; // false while it waits
  let isPresented = false;
  const asks = () => engine.status() === 'ask' && !config.quiet && isDue;
  let opening = null;
  const endWaiting = () => {
    isDue = true;
    if (opening) {
      opening.stop();
    }
  };

  banner = createBanner({ config, win, nonce, engine, act: {
    decide: settle, allowed, exempt: () => isExempt() && { service: matomo.service, isOn: !signals.hasObjected() }, opened: () => askRegion(true), asks, drawn, rewritten: () => opening && opening.listen(),
  } });
  const blocker = createBlocker({
    win,
    nonce,
    members: engine.members,
    isGranted: engine.isGranted,
    isOptional: (id) => engine.optional().indexOf(id) >= 0,
    placeholder: banner.placeholder,
    placed: banner.placed,
    always(target) {
      const needed = engine.members(target);
      for (let i = 0; i < needed.length; i++) {
        const service = config.services.find((s) => s.id === needed[i]);
        needed.push(...(service ? service.dependsOn : []).filter((id) => needed.indexOf(id) < 0));
      }
      const more = needed.filter((id) => engine.members(target).indexOf(id) < 0 && engine.optional().indexOf(id) >= 0 && allowed().indexOf(id) < 0);
      if (more.length) {
        banner.propose(needed); // the placeholder names only one service, so the others need a look first
      } else {
        decide(allowed().concat(needed), 'placeholder');
      }
    },
    timeout: SCRIPT_TIMEOUT,
    warn,
  });

  const api = {
    show() {
      endWaiting();
      banner.open('first');
    },
    showSettings: () => banner.open('settings'),
    hide() {
      clearTimeout(starting);
      if (opening) {
        opening.stop();
      }
      banner.close();
    },
    isGranted: engine.isGranted,
    getChoice: () => ({ ...engine.getChoice(), banner: config.id, version: config.version }),
    acceptAll: () => decide(engine.optional(), 'api'),
    rejectAll: () => decide([], 'api'),
    grant: (targets) => decide(allowed().concat(list(targets)), 'api'),
    revoke: (targets) => decide(allowed().filter((id) => list(targets).indexOf(id) < 0), 'api'),
    whenGranted: engine.whenGranted,
    on: (name, target, fn) => (typeof target === 'function' ? engine.on(name, '*', target) : engine.on(name, target, fn)),
    off: engine.off,
    hooks: engine.hooks,
    // called by the banner's own code file
    code(id, version, map) {
      if (id === config.id && version === config.version && !code.loaded) {
        code.loaded = true;
        Object.keys(map).forEach((target) => engine.hooks(target, map[target]));
      }
    },
    setLanguage: (language) => banner.setLanguage(language),
    // a function gets this object; ["method", ...arguments] calls a method
    push(...items) {
      items.forEach((item) => {
        if (typeof item === 'function') {
          attempt(() => item(api));
        } else if (Array.isArray(item) && CALLS.indexOf(item[0]) >= 0) {
          attempt(() => api[item[0]](...item.slice(1)));
        } else {
          warn('unknown call in the queue');
        }
      });
    },
  };

  const tell = (name, detail) => doc.dispatchEvent(new CustomEvent('fwconsent:' + name, { detail }));
  ['change', 'granted', 'revoked'].forEach((name) => engine.on(name, '*', (detail) => tell(name, detail)));

  win.fwConsent = api;
  blocker.start();
  watchPages(win, () => {
    engine.pageChanged();
    banner.pageChanged();
  });
  // Asks Matomo when an exception could change something for this visitor. Returns null when nobody has to wait.
  let known = false;
  function askRegion(isLooking) {
    const matters = rules.some((rule) => (rule === EXEMPT ? isLooking || !engine.isAllowed(matomo.service) : hasSignal() && engine.status() === 'ask'));
    if (region.isSettled() || !matters) {
      return null;
    }
    return region.ask().then(() => {
      if (!known) {
        known = true;
        signals.exempt(isExempt(), region.isHybrid());
        engine.recheck();
        if (rules.some(region.has)) {
          banner.regionKnown();
        }
      }
    });
  }
  // The banner, or the button that opens it again.
  function present() {
    isPresented = true;
    if (asks()) {
      banner.open('first');
    } else if (!banner.isOpen()) {
      banner.showOpener();
    }
  }

  const started = engine.start().catch((e) => warn('starting failed', e));
  const asking = askRegion();
  if (config.later && !config.quiet && !preview && engine.status() === 'ask') {
    isDue = false;
    opening = createOpening(config.later, win, () => {
      isDue = true;
      if (isPresented && asks() && !banner.isOpen()) {
        present();
      }
    });
  }
  tellOthers(); // not every banner gives signals at the start, and Matomo may have been faster
  if (matomo && !engine.isAllowed(matomo.service) && !asking) {
    signals.started(); // no consent from an earlier page, so nothing of it comes back
  }
  // The owner has opened the website from Matomo to check it, see runtime/check. Without a valid sign Matomo answers with nothing.
  const sign = preview ? null : /^#fw-check-(\w+)/.exec(win.location.hash) || /^fw-check-(\w+)/.exec(win.name);
  if (sign) {
    loadScript(endpoint + '?fwcc_check=' + sign[1], { win, document: doc, nonce, own: true }, SCRIPT_TIMEOUT).catch((e) => {
      warn('the check could not load', e);
      attempt(() => win.opener.postMessage({ fwCheck: 'fw-check-', type: 'blocked' }, '*')); // it says nothing about the page
    });
  }
  api.push(...queue);
  Promise.all([started, asking]).then(signals.started);
  const ready = () => tell('ready', api.getChoice());
  if (preview) {
    ready();
    if (preview === 'settings') {
      banner.open('settings');
    } else {
      present();
    }
  } else if (asking && engine.status() === 'ask') {
    // What the banner says depends on the answer, and whether there is one at all. Meanwhile nothing runs that needs a consent.
    asking.then(() => {
      ready();
      if (!banner.isOpen()) { // the visitor may have opened the settings meanwhile
        present();
      }
    });
  } else {
    ready();
    // in a step of its own: the page can react between the start of this script and the work of showing the banner
    starting = setTimeout(() => banner.isOpen() || present());
  }

  // another tab may have decided meanwhile, or the browser brings back an old state of this page
  const sync = () => {
    const before = engine.status();
    engine.sync();
    const asks = askRegion();
    if (before === 'ask' && engine.status() === 'known') {
      endWaiting();
      banner.close();
    } else if (before === 'known' && engine.status() === 'ask' && !banner.isOpen()) {
      // the choice is gone, for example with the cookies of the browser
      if (asks) {
        asks.then(() => banner.isOpen() || present());
      } else {
        present();
      }
    }
  };
  const syncVisible = () => {
    if (doc.visibilityState !== 'hidden') {
      sync();
    }
  };
  win.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      sync(); // some browsers still call the page hidden at this moment
      if (signals.needsReload()) {
        e.stopImmediatePropagation(); // nothing on this page may start again
        win.location.reload();
      }
    }
  }, true);
  doc.addEventListener('visibilitychange', syncVisible);
  win.addEventListener('focus', syncVisible); // two windows side by side
}
