import { safely } from './matomo.js';

// Tells Matomo what this visitor has allowed, for the visit it measures anyway: the choice goes along with the requests of the tracker. No request of its
// own makes a visit, and nothing is stored in the browser for it.

const PARAMETER = 'fwccv';
const METHODS = ['log', 'link', 'goal', 'ecommerce', 'sitesearch', 'event']; // the kinds of requests, as Matomo names them for plugins of the tracker

// choice: a text with the choice and whether it was made at this visit; a refusal reads like no decision. isSending: whether what this tracker builds now also
// leaves now. mayTell: whether anything may be said about this visitor.
export function createVisits({ choice, isSending, mayTell, trackers }, win) {
  const known = []; // { tracker, last: its last word, null before its first request, isNoted: the visit in Matomo has a word from this page }
  let isHooked = false;
  let hasApplied = false; // something could be said on this page, so the visit may have a word from an earlier one

  const entry = (tracker) => {
    let found = known.find((one) => one.tracker === tracker);
    if (!found) {
      found = { tracker, last: null, isNoted: hasApplied };
      known.push(found);
    }
    return found;
  };

  const say = (one, word) => {
    one.last = word;
    one.isNoted = word !== '';
    return PARAMETER + '=' + encodeURIComponent(word);
  };

  // Matomo builds what waits for a consent at once and sends it later, so nothing goes along with that: it would be the word from before.
  function add({ tracker }) {
    let text = '';
    safely(() => {
      const one = entry(tracker);
      const word = isSending(tracker) && mayTell() ? choice() : '';
      if (word || (one.isNoted && isSending(tracker))) {
        text = '&' + say(one, word);
      } else {
        one.last = '';
      }
    });
    return text;
  }

  // Something may have changed. Whoever has already sent something on this page without the last word sends it now. An empty one takes back what the visit
  // has: the visitor is no longer one of those something may be said about. A visit that has ended does not begin again by that, see "ping" in Matomo.
  function check() {
    safely(() => {
      const word = mayTell() ? choice() : '';
      hasApplied = hasApplied || word !== '';
      trackers().forEach((tracker) => safely(() => {
        const one = entry(tracker);
        const hasSent = one.last !== null || tracker.getNumTrackedPageViews() > 0;
        if (hasSent && isSending(tracker) && (word ? word !== one.last : one.isNoted)) {
          tracker.trackRequest('ping=1&' + say(one, word));
        }
      }));
    });
  }

  function hook() {
    safely(() => {
      if (!isHooked && win.Matomo && typeof win.Matomo.addPlugin === 'function') {
        const plugin = {};
        METHODS.forEach((method) => { plugin[method] = add; });
        win.Matomo.addPlugin('FeinwerkConsentControl', plugin);
        isHooked = true;
      }
    });
  }

  return {
    start() {
      if (win.Matomo) {
        hook();
      } else {
        const waiting = win.matomoPluginAsyncInit = Array.isArray(win.matomoPluginAsyncInit) ? win.matomoPluginAsyncInit : [];
        waiting.unshift(hook); // before all others who wait for Matomo: they may send something at once
        waiting.push(check); // somebody was faster nevertheless
      }
    },
    check,
  };
}
