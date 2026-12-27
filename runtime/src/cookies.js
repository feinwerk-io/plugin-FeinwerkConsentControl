// The cookies of the page. <img name="cookie"> takes the place of document.cookie, then only the browser's own access still works.

function access(doc) {
  let own = null;
  // up from the document itself: MooTools puts something else in the place of window.Document
  for (let page = Object.getPrototypeOf(doc); page && !own && typeof doc.cookie !== 'string'; page = Object.getPrototypeOf(page)) {
    own = Object.getOwnPropertyDescriptor(page, 'cookie');
  }
  return own || { get: () => doc.cookie, set: (cookie) => { doc.cookie = cookie; } };
}

export const readCookies = (win) => access(win.document).get.call(win.document);

export function writeCookie(win, cookie) {
  access(win.document).set.call(win.document, cookie);
}
