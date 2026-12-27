let policy = null;

// Where a page demands Trusted Types, script text and addresses must come from a named policy. It stays private to this file.
export function trusted(win, kind, value) {
  if (!win.trustedTypes) {
    return value;
  }
  try {
    policy = policy || win.trustedTypes.createPolicy('fw-consent', { createScript: (s) => s, createScriptURL: (s) => s });
    return policy[kind](value);
  } catch (e) {
    return value; // the page allows no such policy: the browser then refuses the script
  }
}

// Loads one script of a service. Resolves when it has run, rejects when it fails or takes too long. own: a file that lies beside the
// banner's own script; it may come over http if that one did.
export function loadScript(url, { win, document, nonce, own }, timeout) {
  return new Promise((resolve, reject) => {
    if (typeof url !== 'string' || !(own ? /^https?:\/\/[^/]/i : /^https:\/\/[^/]/i).test(url)) {
      throw new Error('not an https address: ' + url);
    }
    const el = document.createElement('script');
    const timer = setTimeout(() => reject(new Error('no answer within ' + timeout + ' ms: ' + url)), timeout);
    el.async = true;
    if (nonce) {
      el.nonce = nonce;
    }
    el.onload = () => {
      clearTimeout(timer);
      resolve();
    };
    el.onerror = () => {
      clearTimeout(timer);
      reject(new Error('could not load ' + url));
    };
    el.src = win ? trusted(win, 'createScriptURL', url) : url;
    document.head.appendChild(el);
  });
}
