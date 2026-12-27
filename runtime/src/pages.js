// Reports page changes without a reload (single-page apps). A jump within the page (#contact) is none, a route in the hash
// (#/cart, #!/cart) is.
export function watchPages(win, changed) {
  const address = () => {
    const { origin, pathname, search, hash } = win.location;
    return origin + pathname + search + (/^#!?\//.test(hash) ? hash : '');
  };
  let last = address();
  const check = () => {
    const now = address();
    if (now !== last) {
      last = now;
      changed();
    }
  };
  ['pushState', 'replaceState'].forEach((name) => {
    const original = win.history[name];
    win.history[name] = function () {
      const result = original.apply(this, arguments);
      check();
      return result;
    };
  });
  win.addEventListener('popstate', check);
  win.addEventListener('hashchange', check);
}
