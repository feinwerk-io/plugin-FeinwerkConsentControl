const OURS = '[data-fw-consent-banner],[data-fw-consent-placeholder]';
const TYPING = 2000; // ms after the last key in a field
const LOOK = 100; // ms: the browser answers the visitor and draws first, then the page is measured, and not at every step of a wheel
const LEAST_ROOM = 8; // px: less than that is no way to measure a depth by
const MODIFIERS = ['Shift', 'Control', 'Alt', 'AltGraph', 'Meta'];
const HERE = ['', '_self', '_top', '_parent'];

// When a banner opens that does not do so at once: after some seconds, at a depth of the page (percent), or when the visitor does something
// first. Whatever comes first calls open, once. Every page starts anew: without a consent nothing is stored that could tell of an earlier one.
export function createOpening({ seconds, scroll, interaction }, win, open) {
  const { document: doc } = win;
  let listeners = [];
  let timers = [];
  let typed = 0;
  let looking = 0;
  let answering = 0;
  let counting = 0;
  const seen = new Set(); // what has scrolled since the last look

  const later = (fn, ms) => {
    const timer = setTimeout(fn, ms);
    timers.push(timer);
    return timer;
  };
  const listen = () => listeners.forEach(([name, fn]) => win.addEventListener(name, fn, { capture: true, passive: true }));
  function stop() {
    listeners.forEach(([name, fn]) => win.removeEventListener(name, fn, true));
    timers.forEach(clearTimeout);
    listeners = [];
    timers = [];
  }
  function due() {
    const rest = Math.min(typed + TYPING - Date.now(), TYPING);
    if (rest > 0) {
      later(due, rest); // nobody is interrupted in the middle of a word
    } else if (listeners.length) {
      stop();
      open();
    }
  }

  const room = () => doc.documentElement.scrollHeight - win.innerHeight;
  const isField = (el) => !!el && (/^(input|textarea|select)$/.test(el.localName) || el.isContentEditable === true);
  const isPressed = (el) => !!el.closest && !!el.closest('a[href],button,input,summary');

  // Many pages do not scroll themselves, but a large area in them. One inside a component does not say so to the outside.
  const isArea = (el) => el.clientHeight * 2 >= win.innerHeight && el.clientWidth * 2 >= win.innerWidth;
  const hasRoom = (way) => way >= win.innerHeight / 10; // nobody scrolls for less, like the bar with the address on a phone
  const isScrollable = (el) => !!el.localName && isArea(el) && hasRoom(el.scrollHeight - el.clientHeight)
    && /auto|scroll/.test(getComputedStyle(el).overflowY) && !el.getRootNode().host;

  // some browsers stop a little before the end
  const isDeep = (at, way) => way >= LEAST_ROOM && at > 0 && at / way >= scroll / 100 - 0.01;
  const isDeepIn = (el) => isDeep(el.scrollTop, el.scrollHeight - el.clientHeight);
  // Where nothing scrolls, there is no depth to wait for. An area may stand at its depth from the start, as a chat at its end.
  function isDepthless(path) {
    const areas = path.filter(isScrollable);
    return !hasRoom(room()) && (!areas.length || areas.some(isDeepIn));
  }

  // On the next page it starts anew. Here the banner would only flash.
  function isLeaving(e, path) {
    if (e.defaultPrevented) {
      return false;
    }
    if (path.some((el) => el.form && /^(submit|image)$/.test(el.type))) {
      return true;
    }
    const link = path.find((el) => /^(a|area)$/.test(el.localName) && el.href);
    return !!link && !(e.ctrlKey || e.metaKey || e.shiftKey) && !link.hasAttribute('download')
      && HERE.indexOf(link.target) >= 0 && /^https?:$/.test(link.protocol)
      && link.href.split('#')[0] !== win.location.href.split('#')[0];
  }

  function used(e) {
    const { target, type, key } = e;
    const path = e.composedPath(); // empty later on
    // a script of the page can click as well; what somebody does in the banner is no reason to open it
    if (!e.isTrusted || (target.closest && target.closest(OURS)) || (type === 'mousedown' && target !== doc.documentElement)) { // the bar for scrolling belongs to that element
      return;
    }
    // a key that presses a link or a button is followed by a click, which says more
    if (type === 'keydown' && (MODIFIERS.indexOf(key) >= 0 || (/^(Enter| )$/.test(key) && isPressed(path[0])))) {
      return;
    }
    answering = answering || later(() => {
      answering = 0;
      // only now has the page said whether it handles the link itself
      if ((interaction || isDepthless(path)) && !(type === 'click' && isLeaving(e, path))) {
        due();
      }
    }, LOOK);
  }

  function look({ target }) {
    seen.add(target);
    looking = looking || later(() => {
      looking = 0;
      if (isDeep(win.scrollY, room()) || [...seen].some((el) => isArea(el) && isDeepIn(el))) {
        due();
      }
      seen.clear();
    }, LOOK);
  }

  // since the visitor sees the page, not since it has been loaded in the background
  function count() {
    if (!counting && !doc.hidden) {
      counting = later(due, seconds * 1000);
    }
  }

  listeners.push(['keydown', (e) => {
    if (isField(e.composedPath()[0])) {
      typed = Date.now();
    }
  }]);
  if (interaction || scroll) {
    ['wheel', 'touchmove', 'click', 'keydown', 'mousedown'].forEach((name) => listeners.push([name, used]));
  }
  if (scroll) {
    listeners.push(['scroll', look]);
    look({ target: doc }); // after a reload it is where it was
  }
  if (seconds) {
    listeners.push(['visibilitychange', count]);
    count();
  }
  listen();

  return { stop, listen };
}
