// Asks Matomo which exceptions of this banner count at the place of the visitor. The answer names rules, never the place.
// Whatever goes wrong or takes too long: no exception counts on this page.

const TIMEOUT = 1500;

// rules: the exceptions the banner has; known: the answer, where nobody has to be asked (the preview)
export function createRegion({ rules, endpoint, idSite, known }, win) {
  let answer = null;
  let asked = null;

  const read = (data) => ({
    rules: rules.filter((rule) => Array.isArray(data.rules) && data.rules.indexOf(rule) >= 0),
    hybrid: data.hybrid === true,
  });

  function request() {
    // ping: while the plugin is switched off, Matomo makes no visit of it
    const query = new URLSearchParams({ idsite: idSite, ping: 1, send_image: 0, fwcc_region: rules.join() });
    return win.fetch(endpoint + '?' + query, { credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then((response) => (response.ok ? response.json() : {}));
  }

  if (known) {
    answer = read(known);
  }

  return {
    // Resolves when it is settled, never rejects. The answer stays the same as long as the page is there.
    ask() {
      if (!asked) {
        const late = new Promise((resolve) => setTimeout(resolve, TIMEOUT, {}));
        asked = answer || !rules.length ? Promise.resolve()
          : Promise.race([new Promise((resolve) => resolve(request())), late]).catch(() => ({})).then((data) => {
            answer = read(data || {});
          });
      }
      return asked;
    },
    isSettled: () => !rules.length || !!answer,
    has: (rule) => !!answer && answer.rules.indexOf(rule) >= 0,
    isHybrid: () => !!answer && answer.hybrid,
  };
}
