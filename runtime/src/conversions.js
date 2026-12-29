// Tells Feinwerk Conversions API which advertising networks may get the conversions of this visitor: an entry in Matomo's data layer, as the plugin describes it.
// keys: its name for each network => the services and categories of this banner that all have to be allowed; one that does not exist never is. Nothing is said before a decision, because that is no refusal.
// answer: true, false or undefined (not known yet) for a service, and mayPass for everything Matomo measures of this visitor.

export function createConversions({ keys, status, members, answer, mayPass, isPersonal, attempt }, win) {
  const said = {}; // by name
  let hadConsent = false; // on this page, also one that only Consent Mode has told so far
  let isDirect = false; // once it was called itself, the plugin no longer reads the data layer of this page, and no longer Consent Mode either
  let told = '';

  function callPlugin() {
    const plugin = win.Matomo && win.Matomo.FeinwerkConversionsApi;
    if (!plugin || typeof plugin.setConsent !== 'function') {
      return;
    }
    isDirect = true;
    const state = { ...said };
    if (state.google && !isPersonal()) {
      state.googleAdPersonalization = false;
    }
    if (JSON.stringify(state) !== told) {
      told = JSON.stringify(state);
      plugin.setConsent(state);
    }
  }

  function valueOf(key, may) {
    const answers = [may];
    keys[key].map(members).forEach((ids) => answers.push(...(ids.length ? ids.map(answer) : [false])));
    return answers.indexOf(false) >= 0 ? false : answers.indexOf(undefined) >= 0 ? undefined : true;
  }

  // isLast: Matomo is about to send nothing more, because the visitor has not allowed it. Then this refusal has to leave first, or conversions that wait on the server would
  // still go out. The plugin looks into the data layer only once a second, so it may not have read an earlier refusal of this page either.
  return (isLast) => {
    if (status() === 'ask' && !Object.keys(said).length) {
      return;
    }
    const may = isLast ? false : mayPass();
    const values = Object.keys(keys).map((key) => [key, valueOf(key, may)]);
    const isOpen = values.some(([, value]) => value === undefined);
    // while something is open, only a withdrawal cannot wait: the services start one after the other, and that is one message
    const changed = values.filter(([key, value]) => value !== undefined && value !== said[key] && (!isOpen || said[key]));
    changed.forEach(([key, value]) => { said[key] = value; });
    hadConsent = hadConsent || values.some(([, value]) => value);
    if (isDirect || (isLast && hadConsent)) {
      attempt(callPlugin);
    }
    if (changed.length) {
      attempt(() => {
        win._mtm = win._mtm || [];
        win._mtm.push({ event: 'fwcapi_consent', fwcapi_consent: { ...said } });
      });
    }
  };
}
