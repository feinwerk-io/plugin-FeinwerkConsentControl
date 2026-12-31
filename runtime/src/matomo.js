import { deleteCookie, parentDomains } from './clean.js';
import { readCookies, writeCookie } from './cookies.js';
import { lockMatomo } from './lock.js';

// Tells the Matomo trackers of the page what they may do, through their own documented calls only.
//
// A tracker is locked, exempt or allowed. Exempt: the CNIL lets Matomo measure visitors in France without their consent, as long as Matomo itself
// enforces the settings for that and the visitor does not object. That counts for the trackers of this banner's website only.

const CALLS = {
  cookieless: ['requireCookieConsent', 'setCookieConsentGiven'],
  consent: ['requireConsent', 'setConsentGiven'],
};

// Matomo's own cookies end with ".SITE.HASH"; seconds until they expire, unless the tracker writes them again
const LIFETIME = { id: 33955200, ref: 15768000, ses: 1800, cvar: 1800 };

// Matomo 6.1 remembers in it that it may measure without the limits of the CNIL
const MEASUREMENT = 'mtm_measurement_consent';

// Matomo's cookie for "this visitor does not want it"
const REMOVED = 'mtm_consent_removed';
const OPT_OUT = 946080000; // seconds: Matomo keeps an opt-out for 30 years

export function safely(fn) {
  try {
    fn();
  } catch (e) {
    // the page replaced _paq or dataLayer by something else, or one tracker fails: the others still have to be told
  }
}

// a value as Matomo reads it
function decoded(value) {
  try {
    return decodeURIComponent(value);
  } catch (e) {
    return value;
  }
}

// matomo: {mode, service, hybrid}. hybrid: Matomo measures visitors who have agreed without the limits of the CNIL, so it has to hear of it.
// endpoints: the addresses of this Matomo; domain: where the choice in the banner counts, empty: on this host; mayExempt: the banner has the exception for France
export function createMatomo({ matomo, rejectDays, idSite, endpoints, domain, mayExempt }, win, again) {
  // a mode nobody knows locks everything
  const isCookieless = matomo.mode === 'cookieless';
  const [lock, allow] = isCookieless ? CALLS.cookieless : CALLS.consent;
  let level = ''; // '', 'exempt' or 'granted'
  let since = 0; // the time of the choice that has given the consent to the trackers
  let queued = null; // our entry in _paq that gives the consent
  let isExemption = mayExempt ? null : false; // null: Matomo has not answered yet
  let isStarted = false;
  let isUnstored = false; // the visitor has objected, and the browser has not stored it
  let isHybrid = matomo.hybrid === true;
  let isHeld = false; // an opt-out stands against the consent: one for a larger domain, or any while Matomo measures without cookies
  let hooked = false;
  const reported = []; // the trackers that tell Matomo of the consent
  const opened = []; // the trackers that measure under the exemption
  const followed = []; // the trackers whose website is watched

  const trackers = () => win.fwConsentTrackers;
  const isWaiting = () => Array.isArray(win._paq); // matomo.js replaces the array when it creates the first tracker
  const add = (list, item) => list.indexOf(item) < 0 && list.push(item);
  const remove = (list, item) => {
    const at = list.indexOf(item);
    return at >= 0 && list.splice(at, 1).length > 0;
  };

  // the folder of a Matomo: it also takes requests at js/, and its Tag Manager offers that address
  const folder = (url) => {
    const { host, pathname } = new URL(url, win.document.baseURI);
    return host + pathname.replace(/\/(js\/((index|tracker)\.php)?|[^/]*)$/, '/');
  };
  // the tracker of the website the banner belongs to
  function isOwn(tracker) {
    try {
      return String(tracker.getSiteId()) === String(idSite) && (endpoints || []).some((url) => folder(url) === folder(tracker.getTrackerUrl()));
    } catch (e) {
      return false;
    }
  }

  // as the tracker itself would write it
  function writeFor(tracker, cookie, age) {
    const own = tracker.getCookieDomain();
    writeCookie(win, cookie + '; Path=' + (tracker.getCookiePath() || '/') + (own ? '; Domain=' + own : '') + '; Max-Age=' + age + '; SameSite=Lax');
  }

  // An opt-out in Matomo itself, for example on the privacy page, that is newer than the choice in the banner. Matomo stores its time.
  // The choice knows only the second. A refusal in a banner has the time 1.
  const optOuts = () => readCookies(win).split('; ').filter((c) => c.indexOf(REMOVED + '=') === 0).map((c) => Number(c.slice(REMOVED.length + 1)));
  const hasOptedOut = (since) => optOuts().some((time) => time >= (since + 1) * 1000);

  function hasObjected() {
    try {
      return isUnstored || optOuts().some((time) => time !== 1); // also when it has no time that can be read
    } catch (e) {
      return true; // the page may not use cookies (a frame with "sandbox")
    }
  }

  // to: a domain, empty: this host alone; no time: deletes it
  function writeOptOut(time, to) {
    writeCookie(win, REMOVED + '=' + (time || '') + '; Path=/; Max-Age=' + (time ? OPT_OUT : 0) + '; SameSite=Lax' + (to ? '; Domain=' + to : ''));
  }

  // An objection counts wherever the choice counts.
  function writeObjection() {
    const time = Date.now();
    writeOptOut(time, domain);
    if (domain && optOuts().indexOf(time) < 0) {
      writeOptOut(time, ''); // the page is on another domain than the configured one
    } else if (domain && optOuts().length > 1) {
      writeOptOut(0, ''); // each tracker writes one for this host alone, which nobody could take back on another
    }
  }

  // Safari drops a cookie of a script after seven days, so an opt-out is written again as the choice is. It keeps its time and its place: one that counted for
  // more hosts than before could no longer be taken back where it was made. A cookie does not tell its domain, but it shows which deletion was the right one.
  function renewOptOut() {
    if (optOuts().some((time) => !(time > 1))) {
      return; // the mark of a refusal, or nothing that can be read
    }
    (domain ? ['', domain] : ['']).forEach((to) => {
      const all = optOuts();
      writeOptOut(0, to);
      optOuts().forEach((time) => all.splice(all.indexOf(time), 1));
      all.forEach((time) => writeOptOut(time, to));
    });
  }

  // What the page has put into Matomo's queue before the first tracker is there
  const queue = (call, at = 1) => (isWaiting() ? win._paq.filter((entry) => Array.isArray(entry) && entry[0] === call).map((entry) => String(entry[at])) : []);

  // This host alone, and the domains that lie within one of these
  function domainsWithin(wide) {
    const names = wide.filter(Boolean).map((name) => name.toLowerCase().replace(/^\*?\./, ''));
    return parentDomains(win.location.hostname).filter((one) => !one || names.some((name) => (one + '.').endsWith('.' + name + '.')));
  }

  // Where the choice counts or a tracker of this page keeps its cookies. An opt-out for a larger domain was made on another website there, so it is not
  // for a consent on this one to take back.
  function domainsHere() {
    const wide = [domain, ...queue('setCookieDomain')];
    trackers().forEach((tracker) => safely(() => wide.push(tracker.getCookieDomain())));
    return domainsWithin(wide);
  }

  // Matomo deletes it only under the domain and path of a tracker. While it still finds another one, setConsentGiven() never ends.
  function isOptOutGone(isHere) {
    safely(() => deleteCookie(REMOVED, {}, win, isHere ? domainsHere() : null));
    return !optOuts().length;
  }

  // After a consent. What is left then is an opt-out of the visitor for other websites, or the mark of a refusal in a banner there: the mark only
  // stops Matomo at once, and that banner knows the refusal itself.
  const isOptOutLifted = () => isOptOutGone(true) || (optOuts().every((time) => time === 1) && isOptOutGone());

  // Under which domains a refusal deletes this cookie; null: all. Matomo's cookies name their website: _pk_id.SITE.HASH. Where trackers have a common
  // cookie domain, the page sees those of the other websites too. They go only where this choice counts.
  function reach(cookie) {
    const [, site] = /^_pk_[a-z]+\.([^.]+)\.\w+$/.exec(cookie) || [];
    const own = [String(idSite), ...queue('setSiteId'), ...queue('addTracker', 2)];
    trackers().forEach((tracker) => safely(() => own.push(String(tracker.getSiteId()))));
    return !site || own.indexOf(site) >= 0 ? null : domainsWithin([domain]);
  }

  // Matomo would believe it with every request, and nothing keeps it from reading it. So this one goes for the whole domain.
  function forgetMeasurement() {
    if (('; ' + readCookies(win)).indexOf('; ' + MEASUREMENT + '=') >= 0) {
      deleteCookie(MEASUREMENT, {}, win);
    }
  }

  // The tracker says with every request that this visitor has agreed. Only where Matomo knows the difference, and it stays silent about whoever has opted out.
  function mayReport(tracker) {
    return isCookieless && isHybrid && typeof tracker.requireConsentForRestrictedData === 'function' && tracker.hasConsent() && !optOuts().length;
  }

  function report(tracker) {
    if (reported.indexOf(tracker) < 0 && mayReport(tracker)) {
      forgetMeasurement();
      tracker.requireConsentForRestrictedData();
      tracker.setConsentGiven(true);
      add(reported, tracker);
      return true;
    }
    return false;
  }

  // While Matomo has no cookies it recognises a visit by the browser, and what it reads out of the browser is part of that. If that came with the
  // consent, in the middle of a page, the visit would end there and a second one begin. So the cookies come at once and the rest with the next page.
  function tellQuietly(tracker, tell) {
    const enable = tracker.enableBrowserFeatureDetection;
    if (isCookieless && tracker.getNumTrackedPageViews() > 0) {
      tracker.enableBrowserFeatureDetection = () => {}; // Matomo calls it with every consent
    }
    try {
      tell(tracker);
    } finally {
      tracker.enableBrowserFeatureDetection = enable;
    }
  }

  // Tells the tracker that it may, and puts back what it has deleted while it was locked, before the banner could tell it that this
  // visitor has agreed: otherwise everybody who comes back would be a new visitor.
  function open(tracker, tell) {
    const written = [];
    String(trackers().before || '').split('; ').forEach((cookie) => {
      const [name, type, site] = /^[^=]*?(id|ref|ses|cvar)\.([^.=]+)\.\w+(?==)/.exec(cookie) || [];
      if (name && site === String(tracker.getSiteId()) && ('; ' + readCookies(win)).indexOf('; ' + name + '=') < 0) {
        writeFor(tracker, cookie, LIFETIME[type]);
        written.push(name);
      }
    });
    tellQuietly(tracker, tell);
    // Only now the tracker reads cookies and shows which name is its own. The others belong to another tracker or a former cookie domain.
    if (written.length) {
      const all = readCookies(win).split('; ');
      // the ID can have expired before the others
      const own = Object.keys(LIFETIME).map((type) => {
        const value = tracker.getCookie(type);
        return value && all.find((cookie) => cookie.split('=')[0].indexOf(type + '.') >= 0 && decoded(cookie.slice(cookie.indexOf('=') + 1)) === String(value));
      }).find(Boolean) || '=';
      const hash = own.split('=')[0].split('.').pop();
      written.filter((name) => name.split('.').pop() !== hash).forEach((name) => writeFor(tracker, name + '=', 0));
    }
  }

  const each = (fn) => trackers().forEach((tracker) => safely(() => fn(tracker)));
  const allowIt = (tracker) => tracker[allow]();

  // with the consent
  function grant(tracker) {
    if (remove(opened, tracker)) {
      tellQuietly(tracker, report); // it already measures
      // what an opt-out in Matomo has taken from it does not come back when the visitor takes the opt-out back
      if (!tracker.areCookiesEnabled() || (!isCookieless && !tracker.hasConsent())) {
        tellQuietly(tracker, allowIt);
      }
      return;
    }
    open(tracker, () => report(tracker) || allowIt(tracker));
  }

  // The exemption counts for one website. A page can give its tracker another one at any time.
  function follow(tracker) {
    add(opened, tracker);
    if (add(followed, tracker)) {
      ['setSiteId', 'setTrackerUrl'].forEach((name) => {
        const set = tracker[name];
        tracker[name] = (...args) => {
          set.apply(tracker, args);
          if (opened.indexOf(tracker) >= 0 && !isOwn(tracker)) {
            close(tracker);
          }
        };
      });
    }
  }

  // without it, in France
  function exempt(tracker) {
    // The visitor can have objected meanwhile, in Matomo itself or in another tab. To allow the tracker would delete that.
    // Nor does it write cookies where it sends nothing: without cookies, the mark of a refusal in another banner stays too.
    if (level === 'exempt' && opened.indexOf(tracker) < 0 && isOwn(tracker) && !hasObjected() && !(isCookieless && optOuts().length)) {
      const isLimited = isCookieless && isHybrid && typeof tracker.requireConsentForRestrictedData === 'function';
      if (isLimited) {
        forgetMeasurement(); // first: the page may have switched hybrid tracking on itself, and allowing the tracker already sends a request
      }
      open(tracker, allowIt);
      follow(tracker);
      if (isLimited) {
        tracker.requireConsentForRestrictedData(); // a consent changes what Matomo measures from then on
      }
    }
  }

  // The trackers to come, however they come: those of the queue get their website later than those a script creates.
  function hook() {
    if (hooked) {
      return;
    }
    hooked = true;
    const next = (tracker) => safely(() => {
      if (isHeld) {
        // The new tracker can keep its cookies for the domain of the opt-out, then it was made for this website too. The page sets that domain after this.
        setTimeout(() => safely(() => isHeld && again()));
        return;
      }
      (level === 'granted' ? report : exempt)(tracker);
    });
    const listen = () => {
      win.Matomo.on('TrackerSetup', next); // after the lock, which has registered itself before
      trackers().forEach(next);
    };
    if (win.Matomo && typeof win.Matomo.on === 'function') {
      safely(() => win.Matomo.on('TrackerSetup', next));
      return;
    }
    win.matomoPluginAsyncInit.push(listen);
    if (isWaiting()) {
      win._paq.unshift([function first() {
        next(this);
      }]);
    }
  }

  // false: it cannot be done here, Matomo stays locked
  function give() {
    // Without cookies, this consent is not about being measured, so an opt-out stays. Matomo sends nothing then, but it would write its cookies all the same.
    isHeld = isCookieless ? optOuts().length > 0 : !isOptOutLifted();
    if (isHeld) {
      hook();
      return false;
    }
    trackers().give = allow;
    if (isWaiting()) {
      queued = [allow];
      win._paq.push(queued);
    }
    if (isHybrid && isCookieless) {
      hook();
    }
    each(grant);
    return true;
  }

  // back to the exemption, or locked again without a trace for others
  function close(tracker) {
    if (remove(reported, tracker)) {
      tracker.forgetConsentGiven();
    }
    remove(opened, tracker);
    if (!isCookieless) {
      deleteCookie('mtm_consent', {}, win, ['']); // the tracker does not trust it any more, see lock.js, but another copy could
    }
    tracker.forgetCookieConsentGiven();
    if (isCookieless) {
      if (tracker.disableBrowserFeatureDetection) {
        tracker.disableBrowserFeatureDetection(); // goes on, with nothing out of the browser
      }
      return true;
    }
    tracker.requireConsent();
    return !tracker.hasConsent();
  }

  // Matomo applies the queue in an order of its own: a consent comes after a withdrawal. So the consent leaves the queue again.
  function unqueue() {
    const at = isWaiting() ? win._paq.indexOf(queued) : -1;
    if (at >= 0) {
      win._paq.splice(at, 1);
    }
  }

  // silent: for this page only. An opt-out in Matomo keeps its own cookie and time, and a page that knows no choice does not speak for others.
  function takeBack(silent, toExempt) {
    trackers().give = '';
    if (!toExempt) {
      // When Matomo says next that it may go on without the consent, the visitor stays the same one. Only this page remembers it, until then.
      trackers().before = isExemption === null ? readCookies(win) : '';
    }
    unqueue();
    // A refusal keeps the time of an opt-out in Matomo: it counts for the other websites of this host too.
    const time = Math.max(1, ...optOuts().filter((t) => t > 0));
    each((tracker) => {
      if (toExempt && isOwn(tracker)) {
        if (remove(reported, tracker)) {
          tracker.forgetConsentGiven(); // goes on under the limits of the CNIL
        }
        follow(tracker);
        return;
      }
      if (isCookieless || silent || toExempt) {
        if (close(tracker)) {
          return;
        }
      }
      tracker.forgetConsentGiven(rejectDays * 24);
      // It stops Matomo in every tab. Without a time nobody takes it for an opt-out of the visitor in Matomo.
      writeFor(tracker, REMOVED + '=' + time, time > 1 ? OPT_OUT : rejectDays * 86400);
    });
  }

  return {
    prepare: () => safely(() => lockMatomo(win, lock)),

    // the stored choice has been applied: from now on a new consent starts with nothing
    started() {
      isStarted = true;
      trackers().before = '';
      if (mayExempt) {
        safely(renewOptOut);
      }
    },

    // whether an opt-out in Matomo itself is the last word of this visitor about this service
    optedOut(id, time) {
      if (isCookieless || id !== matomo.service) {
        return false;
      }
      try {
        return hasOptedOut(time);
      } catch (e) {
        return true; // the page may not use cookies (a frame with "sandbox"): Matomo stays locked there anyway
      }
    },

    hasObjected,
    reach,

    // Whether what this tracker of the website builds now also leaves now: not while it waits for the consent, and not after an opt-out. The tracker notices one
    // from another tab only when it sends. Until then what it builds would wait, and go out later although the visitor has refused meanwhile.
    isSending: (tracker) => isOwn(tracker) && tracker.hasConsent() && !optOuts().length,

    // Whether Matomo may hear what the visitor has allowed: nothing about whoever is measured without consent in France, or may be. That is for counting alone.
    // Whoever has agreed is not one of them, also while an opt-out holds the consent back. Matomo sends nothing then.
    mayTell: () => level === 'granted' || isHeld || isExemption === false,

    // What Matomo has answered: whether this visitor may be measured without consent. It counts from the next update() on.
    exempt(isOn, hybrid) {
      isExemption = isOn;
      isHybrid = isHybrid || hybrid;
    },

    // The visitor objects to being measured without consent, or takes that back. It is Matomo's own opt-out, so its other forms on the website show the same.
    // isSaid: the visitor takes back the objection itself, wherever it was made. A consent does so only for this website.
    object(isOn, isSaid) {
      isUnstored = isOn;
      safely(() => {
        if (isOn) {
          each((tracker) => tracker.optUserOut()); // first: a tracker complains when it finds another time than its own
          writeObjection();
          isUnstored = !optOuts().length;
        } else if (isSaid ? isOptOutGone() : isOptOutLifted()) {
          if (isCookieless) {
            each((tracker) => tracker.forgetUserOptOut());
          }
          // The opt-out had closed the trackers. The next update() opens them again, as far as they may.
          unqueue();
          trackers().give = '';
          level = '';
          reported.length = 0;
          opened.length = 0;
        }
      });
    },

    // time: when the visitor chose, in seconds; 0: no choice yet, or none about Matomo
    update(isAllowed, time) {
      safely(() => {
        const optedOut = !isCookieless && hasOptedOut(time || 0);
        const next = isAllowed && !optedOut ? 'granted' : isExemption && !hasObjected() ? 'exempt' : '';
        const before = level;
        isHeld = false;
        // A tracker can have lost it: the visitor had opted out in Matomo and has now chosen again. The opt-out also takes the cookies from Matomo. To take it
        // back does not bring them again, and the page may have switched them off itself, so only a new choice does.
        const lost = next === 'granted' && before === next
          ? trackers().filter((tracker) => (time !== since && !tracker.areCookiesEnabled()) || (!isCookieless && !tracker.hasConsent())) : [];
        if (next === 'granted' && (before !== next || lost.length)) {
          lost.forEach((tracker) => remove(reported, tracker));
          if (give()) {
            level = next;
            since = time;
          }
          return;
        }
        since = time;
        level = next;
        if (before === 'granted' && next !== before) {
          takeBack(optedOut || !time, next === 'exempt');
        }
        if (next === 'exempt' && before !== next) {
          if (!isCookieless && !isOptOutGone()) {
            level = '';
            return;
          }
          hook();
          each(exempt);
        } else if (!next && before === 'exempt') {
          trackers().slice().filter((tracker) => opened.indexOf(tracker) >= 0).forEach((tracker) => safely(() => close(tracker)));
        }
        if (isStarted && isExemption !== null) {
          trackers().before = '';
        }
      });
    },
  };
}
