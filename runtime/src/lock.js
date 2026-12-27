// Makes every Matomo tracker of the page wait for the visitor: those of the queue _paq and those another script creates, sooner or
// later. call: "requireCookieConsent" or "requireConsent".
// A copy of this function also stands in the code for the website and in the banner tag, where it works before the banner has
// loaded. So it uses nothing from outside.
export function lockMatomo(win, call) {
  // What it has locked. "give": set by the banner while there is a consent, the call that tells a new tracker of it. "before": the cookies
  // as they were. A locked tracker deletes its own, and only the banner, which may load later, knows whether this visitor has agreed on
  // an earlier page and gets them back.
  var trackers = Array.isArray(win.fwConsentTrackers) ? win.fwConsentTrackers : (win.fwConsentTrackers = []);

  // Which path the cookie was set for, nobody knows any more. isWide: also those that count for more than this host.
  function forget(name, isWide) {
    if (('; ' + win.document.cookie).indexOf('; ' + name + '=') < 0) {
      return;
    }
    var host = win.location.hostname.split('.');
    var domains = [''];
    for (var i = 0; isWide && i < host.length - 1; i++) {
      domains.push(';domain=' + host.slice(i).join('.'));
    }
    var folders = win.location.pathname.split('/').slice(1, 9);
    domains.forEach(function (domain) {
      var path = '';
      [''].concat(folders).forEach(function (folder) {
        path += folder;
        win.document.cookie = name + '=;max-age=0;path=' + (path || '/') + domain;
        path += '/';
        win.document.cookie = name + '=;max-age=0;path=' + path + domain;
      });
    });
  }

  // Matomo remembers a consent for 30 years when a former solution asked it to, and would trust that more than the banner. One for a whole
  // domain can belong to another website there, so it stays, and ignoreFormer() keeps it from counting here.
  function forgetFormer() {
    try {
      forget('mtm_consent');
      forget('mtm_cookie_consent');
    } catch (e) {
      // the page may not use cookies, so there is none
    }
  }

  function ignoreFormer(tracker) {
    tracker.getRememberedConsent = tracker.getRememberedCookieConsent = function () {
      return null;
    };
    // Matomo also reads the remembered consent with every request, but only while the tracker may use cookies. Its own setConsentGiven() comes
    // through here as well, after it has noted the consent.
    var own = tracker.setCookieConsentGiven;
    if (call === 'requireConsent' && own && !own.isGuarded) {
      tracker.setCookieConsentGiven = function () {
        return tracker.hasConsent() ? own.apply(tracker, arguments) : false;
      };
      tracker.setCookieConsentGiven.isGuarded = true;
    }
    // While an opt-out stands that this tracker cannot delete, because it counts for a larger domain, Matomo would send what waits and let it wait
    // again without end. It also stands for the visitor. So nothing happens then.
    var give = tracker.setConsentGiven;
    if (give && !give.isGuarded) {
      tracker.setConsentGiven = function () {
        var domain = tracker.getCookieDomain();
        win.document.cookie = 'mtm_consent_removed=;max-age=0;path=' + (tracker.getCookiePath() || '/') + (domain ? ';domain=' + domain : '');
        if (!isOptedOut()) {
          give.apply(tracker, arguments);
        }
      };
      tracker.setConsentGiven.isGuarded = true;
    }
  }

  // The visitor can opt out in Matomo itself after the consent, on the same page. The consent had deleted every opt-out before it.
  function isOptedOut() {
    return ('; ' + win.document.cookie).indexOf('; mtm_consent_removed=') >= 0;
  }

  function mayGive() {
    return trackers.give && !isOptedOut();
  }

  // Whoever takes back an opt-out in Matomo itself, for example on the privacy page, has not agreed to anything by that. Matomo would report a consent
  // and read the browser again. It would also never end while it still finds an opt-out that counts for more than this host.
  function guard(tracker) {
    var out = tracker.optUserOut;
    var back = tracker.forgetUserOptOut;
    if (!out || !back || back.isGuarded) {
      return;
    }
    tracker.optUserOut = function () {
      if (call === 'requireCookieConsent' && tracker.requireConsentForRestrictedData && !tracker.isConsentRequired()) {
        tracker.requireConsentForRestrictedData(); // from now on only a real consent is reported as one
      }
      return out.apply(tracker, arguments);
    };
    tracker.forgetUserOptOut = function () {
      var enable = tracker.enableBrowserFeatureDetection;
      forget('mtm_consent_removed', true);
      if (isOptedOut()) {
        return;
      }
      tracker.enableBrowserFeatureDetection = function () {};
      try {
        back.apply(tracker, arguments);
      } finally {
        tracker.enableBrowserFeatureDetection = enable;
      }
    };
    tracker.forgetUserOptOut.isGuarded = true;
  }

  function lock(tracker) {
    forgetFormer(); // again: a page can change its address without loading, and see other cookies there
    ignoreFormer(tracker);
    if (mayGive()) {
      // The call deletes the cookies of the website it knows. Whoever has agreed keeps them.
      var site = tracker.getSiteId();
      tracker.setSiteId('');
      tracker[call]();
      tracker.setSiteId(site);
      tracker[trackers.give]();
    } else {
      tracker[call]();
      if (call === 'requireCookieConsent' && tracker.disableBrowserFeatureDetection) {
        // Matomo goes on without cookies, so what it reads out of the browser (screen, plugins, details of the browser) has to wait as
        // well. It turns that on again itself when it hears of the consent to cookies.
        tracker.disableBrowserFeatureDetection();
      }
    }
    guard(tracker);
    if (trackers.indexOf(tracker) < 0) {
      trackers.push(tracker);
      // Whoever configures the new tracker next may ask for the consent as well. That must not take away the one there is.
      ['requireConsent', 'requireCookieConsent'].forEach(function (name) {
        var own = tracker[name];
        tracker[name] = function () {
          return mayGive() ? false : own.apply(tracker, arguments);
        };
      });
    }
  }

  function watch() {
    // first those to come: nothing that goes wrong with one tracker may leave the others open
    win.Matomo.on('TrackerSetup', lock);
    trackers.concat(win.Matomo.getAsyncTrackers()).forEach(function (tracker) {
      try {
        lock(tracker);
      } catch (e) {
        // the next one
      }
    });
  }

  try {
    if (!('before' in trackers)) {
      trackers.before = win.document.cookie;
    }
  } catch (e) {
    // the page may not use cookies, so there is none
  }
  forgetFormer();
  if (win.Matomo && typeof win.Matomo.getAsyncTrackers === 'function') {
    watch();
    return;
  }
  // <a id="_paq"> in the page is found under this name as well
  if (!win._paq || typeof win._paq.push !== 'function') {
    win._paq = [];
  }
  // twice the same entry would bring a message in the console
  if (!Array.isArray(win._paq) || !win._paq.some(function (entry) { return entry && entry[0] === call; })) {
    win._paq.push([call]);
  }
  // first of all: a tag may already have registered the function that creates its trackers
  if (!Array.isArray(win.matomoPluginAsyncInit)) {
    win.matomoPluginAsyncInit = [];
  }
  win.matomoPluginAsyncInit.unshift(watch);
}
