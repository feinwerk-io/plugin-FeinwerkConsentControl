import { createMatomo, safely } from './matomo.js';

// Tells Google Consent Mode, Microsoft and the Matomo tracker what is allowed, through their own documented calls only.

const GOOGLE = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];

// Sends a state only when it is new. While the last one still waits for its script, the new one takes its place: a script that starts
// must not carry out a word that no longer counts. Clarity would delete its cookies on every page for a "denied" before the "granted".
function teller(send, isWaiting, first) {
  let told = null;
  let last = JSON.stringify(first);
  return (state) => {
    if (JSON.stringify(state) === last) {
      return;
    }
    last = JSON.stringify(state);
    if (told && isWaiting(told)) {
      Object.assign(told, state);
      return;
    }
    told = state;
    send(told);
  };
}

// again: has the choice of the visitor read and applied once more
export function createSignals({ google, microsoft, matomo, rejectDays, idSite, endpoint, storage, regions }, win, address, again) {
  const tracking = matomo && matomo.mode !== 'off' ? createMatomo({
    matomo, rejectDays, idSite, endpoints: [address, endpoint].filter(Boolean), domain: storage && storage.type === 'cookie' ? storage.domain : '', mayExempt: (regions || []).indexOf('fr-cnil') >= 0,
  }, win, again) : null;
  let lastGoogle = null;

  function gtag() {
    if (typeof win.gtag === 'function') {
      win.gtag.apply(win, arguments);
      return;
    }
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push(arguments); // Google reads the arguments object, not an array
  }

  const has = (service) => !!microsoft && microsoft[service].length > 0;
  const word = (allowed) => (allowed ? 'granted' : 'denied');

  // Microsoft Advertising reads its queue as one flat list
  function uet(command, state) {
    win.uetq = win.uetq || [];
    win.uetq.push('consent', command, state);
  }
  const tellUet = teller((state) => uet('update', state), (state) => Array.isArray(win.uetq) && win.uetq.indexOf(state) >= 0, { ad_storage: 'denied' });

  function clarity(...values) {
    win.clarity = win.clarity || function queue() {
      (win.clarity.q = win.clarity.q || []).push(arguments); // as in Microsoft's own code for the page
    };
    win.clarity(...values);
  }
  const tellClarity = teller((state) => clarity('consentv2', state), (state) => (win.clarity.q || []).some((call) => call[1] === state));
  let clarityState = ''; // '', 'granted' or 'stopped'
  const isClarityRunning = () => !!win.clarity && !!win.clarity.v;

  // A running Clarity that hears "denied" starts again without cookies, and then takes over what Google was told. So it has to stop.
  function stopClarity() {
    clarityState = 'stopped';
    safely(() => clarity('stop'));
  }

  // Storage for ads needs the consent to the ads as well.
  function updateClarity(allowed, ads) {
    const tell = () => tellClarity({ ad_Storage: word(allowed && ads), analytics_Storage: word(allowed) });
    const before = clarityState;
    if (allowed) {
      clarityState = 'granted';
      tell();
      if (before === 'stopped') {
        clarity('start');
      }
      return;
    }
    if (!isClarityRunning()) {
      tell(); // it still loads, or sleeps and wakes up by itself: then it has to read this before it stops
    }
    if (before === 'granted') {
      stopClarity();
    }
    tell();
  }

  function states(isGranted) {
    const map = google.map || {};
    const result = {};
    GOOGLE.concat(Object.keys(map)).forEach((type) => {
      result[type] = map[type] && isGranted(map[type]) === true ? 'granted' : 'denied';
    });
    return result;
  }

  return {
    // Matomo's own opt-out, and being measured without consent; see matomo.js
    optedOut: (id, time) => !!tracking && tracking.optedOut(id, time),
    hasObjected: () => !!tracking && tracking.hasObjected(),
    object: (isOn, isSaid) => tracking && tracking.object(isOn, isSaid),
    reach: (cookie) => (tracking ? tracking.reach(cookie) : null),
    exempt: (isOn, hybrid) => tracking && tracking.exempt(isOn, hybrid),
    isSending: (tracker) => !!tracking && tracking.isSending(tracker),
    mayTell: () => !!tracking && tracking.mayTell(),

    // before anything else on the page: everything denied
    prepare() {
      if (google) {
        safely(() => {
          const denied = states(() => false);
          lastGoogle = JSON.stringify(denied);
          gtag('consent', 'default', { ...denied, wait_for_update: google.waitForUpdate });
          if (google.adsDataRedaction) {
            gtag('set', 'ads_data_redaction', true);
          }
          if (google.urlPassthrough) {
            gtag('set', 'url_passthrough', true);
          }
        });
      }
      if (has('uet')) {
        safely(() => uet('default', { ad_storage: 'denied' }));
      }
      if (tracking) {
        tracking.prepare();
      }
    },

    // the stored choice has been applied: from now on a new consent starts with nothing
    started() {
      if (tracking) {
        tracking.started();
      }
    },

    // A stopped Clarity starts again by itself when the browser brings the page back from its memory.
    needsReload: () => clarityState === 'stopped',

    // time: when the visitor chose, in seconds; 0: no choice yet, or none about Matomo
    update(isGranted, time) {
      if (google) {
        safely(() => {
          const now = states(isGranted);
          if (JSON.stringify(now) !== lastGoogle) {
            if (clarityState === 'granted' && isClarityRunning()) {
              stopClarity(); // it takes over every word to Google at once; it starts again below when it still may
            }
            gtag('consent', 'update', now);
            lastGoogle = JSON.stringify(now);
          }
        });
      }
      const isOne = (id) => isGranted(id) === true;
      const ads = has('uet') && microsoft.uet.every(isOne); // several services share one signal: it needs the consent to all of them
      if (has('uet')) {
        safely(() => tellUet({ ad_storage: word(ads) }));
      }
      if (has('clarity')) {
        safely(() => updateClarity(microsoft.clarity.some(isOne), ads)); // a page has only one: it runs for each of its services and stops with the last
      }
      if (tracking) {
        tracking.update(isOne(matomo.service), time);
      }
    },
  };
}
