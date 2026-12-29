import { trusted } from './loader.js';

// Keeps scripts, frames and images of the page off until their service is allowed:
//   <script type="text/plain" data-fw-consent="ads">...</script>      (or data-fw-src="https://...")
//   <iframe data-fw-consent="youtube" data-fw-src="https://...">      (shows a placeholder)
const SELECTOR = '[data-fw-consent]';
const HIDDEN = 'data-fw-hidden'; // on a frame that waits: how it looked before
const BOX = '[data-fw-consent-placeholder]';
const RETURNS = 5; // how often a placeholder comes back that the page has removed

export function createBlocker({ win, nonce, members, isGranted, isOptional, placeholder, placed, always, timeout, warn }) {
  const doc = win.document;
  const ready = new Set(); // services that may use the page now
  const done = new Set(); // elements that run
  const boxes = new Map(); // frame => its placeholder
  const returned = new WeakMap(); // frame => how often its placeholder has come back
  const copies = new Map(); // script of React => the copy of it that runs
  const told = new Set(); // warnings are given once
  const early = new Set(); // services that were allowed on this page before, or loaded once
  const queues = new Map(); // target => the end of its queue of scripts
  let observer = null;

  // a form with a field called "matches" or "getAttribute" hides the methods of these names
  const own = win.Element.prototype;
  const page = Object.getPrototypeOf(doc); // MooTools puts something else in the place of window.Document
  const attribute = (el, name) => own.getAttribute.call(el, name);
  const targetOf = (el) => attribute(el, 'data-fw-consent') || '';
  const isScript = (el) => el.localName === 'script';
  const isFrame = (el) => el.localName === 'iframe';
  // React leaves its marks on the elements it has made or taken over. It stops with an error when one of them is gone that it wants to remove.
  const isReact = (el) => Object.keys(el).some((key) => key.indexOf('__react') === 0);

  function mayRun(el) {
    const needed = members(targetOf(el));
    return needed.length > 0 && isGranted(targetOf(el)) === true && needed.every((id) => ready.has(id));
  }

  function address(el) {
    const value = attribute(el, 'data-fw-src') || (isScript(el) && attribute(el, 'src')) || '';
    try {
      return value && /^https?:$/.test(new URL(value, doc.baseURI).protocol) ? value : '';
    } catch (e) {
      return '';
    }
  }

  // The browser may still be reading the page: an element is complete once something follows it. What follows head and body does not
  // count, the banner itself stands there.
  function isComplete(el) {
    if (doc.readyState !== 'loading') {
      return true;
    }
    for (let node = el; node && node !== doc.body && node !== doc.documentElement; node = node.parentNode) {
      if (node === doc.head) {
        return !!doc.body;
      }
      if (node.nextSibling) {
        return true;
      }
    }
    return false;
  }

  function runScript(el) {
    const copy = doc.createElement('script');
    const src = address(el);
    [...el.attributes].forEach((a) => {
      if (['type', 'src', 'nonce', 'data-fw-consent', 'data-fw-src', 'data-fw-type'].indexOf(a.name) < 0) {
        copy.setAttribute(a.name, a.value);
      }
    });
    if (el.getAttribute('data-fw-type')) {
      copy.type = el.getAttribute('data-fw-type');
    }
    if (el.nonce) {
      copy.nonce = el.nonce;
    }
    copy.async = el.hasAttribute('async');
    return new Promise((resolve) => {
      if (src) {
        const timer = setTimeout(resolve, timeout);
        const next = () => {
          clearTimeout(timer);
          resolve();
        };
        copy.addEventListener('load', next);
        copy.addEventListener('error', () => {
          warn('could not load ' + src);
          next();
        });
        copy.src = trusted(win, 'createScriptURL', src);
      } else {
        copy.text = trusted(win, 'createScript', el.text);
      }
      if (isReact(el)) {
        el.before(copy); // first, so that a script which looks for itself finds the one that runs
        copies.set(el, copy);
      } else {
        el.replaceWith(copy);
      }
      if (!src || copy.async) {
        resolve();
      }
    });
  }

  // Out of the page and back without an address: this ends a frame at once and leaves nothing for the back button.
  function empty(el) {
    const [parent, next] = [el.parentNode, el.nextSibling];
    own.remove.call(el);
    own.removeAttribute.call(el, 'src');
    if (parent) {
      parent.insertBefore(el, next);
    }
  }

  function conceal(el) {
    el.hidden = true;
    el.style.setProperty('display', 'none', 'important');
  }

  function reveal(el) {
    const former = (el.getAttribute(HIDDEN) || ',,').split(',');
    el.hidden = !!former[0];
    el.style.setProperty('display', former[2], former[1]);
  }

  function hide(el) {
    if (boxes.has(el) || !el.parentNode) {
      return;
    }
    const target = targetOf(el);
    const box = placeholder(el, {
      once() {
        members(target).forEach((id) => early.add(id));
        show(el);
      },
      always: () => always(target),
      // for measuring: the frame stands in the page and goes again before anything is drawn. It still has no address.
      reveal: () => reveal(el),
      conceal: () => conceal(el),
    });
    if (box) {
      boxes.set(el, box);
      if (el.hasAttribute('src')) {
        empty(el); // a copy the page has made while the frame was allowed
      }
      el.setAttribute(HIDDEN, [el.hidden ? 1 : '', el.style.getPropertyPriority('display'), el.style.getPropertyValue('display')].join());
      conceal(el);
      el.after(box);
    }
  }

  function unhide(el) {
    reveal(el);
    el.removeAttribute(HIDDEN);
    if (boxes.has(el)) {
      boxes.get(el).remove();
      boxes.delete(el);
    }
  }

  // The page may copy a waiting frame together with its placeholder, as sliders do, or take the frame away.
  function tidy() {
    [...copies.keys()].filter((el) => !el.isConnected).forEach((el) => {
      if (copies.get(el).isConnected) {
        copies.get(el).remove();
      }
      copies.delete(el);
    });
    [...boxes.keys()].filter((el) => !el.isConnected).forEach(unhide);
    // An app that takes over the page the server has built removes what it does not know.
    boxes.forEach((box, el) => {
      const times = returned.get(el) || 0;
      if (!box.isConnected && times < RETURNS) {
        returned.set(el, times + 1);
        el.after(box);
      }
    });
    const known = new Set(boxes.values());
    doc.querySelectorAll('[' + HIDDEN + ']').forEach((el) => {
      if (!boxes.has(el)) {
        const next = el.nextElementSibling;
        if (next && own.matches.call(next, BOX) && !known.has(next)) {
          next.remove();
        }
        unhide(el);
      }
    });
  }

  function show(el) {
    const src = address(el);
    if (!src) {
      return;
    }
    const focused = boxes.has(el) && doc.activeElement === boxes.get(el);
    if (boxes.has(el)) {
      unhide(el);
    }
    done.add(el);
    el.setAttribute('src', src);
    if (focused) {
      el.focus({ preventScroll: true }); // the button that had the focus is gone, what it loaded stands in its place
    }
  }

  async function run(el) {
    // On a page with nonces a script with an address runs only if it carries one. Otherwise markup smuggled into the page could use
    // the banner to get past a policy with 'strict-dynamic'. Code inside the page is refused by such a policy itself.
    if (el.type === 'text/plain' && address(el) && nonce !== '' && (!nonce || el.nonce !== nonce)) {
      warn('a blocked script has no valid nonce and stays blocked');
    } else if (el.type === 'text/plain') {
      await runScript(el);
    }
  }

  const elements = (root) => (root !== doc && own.matches.call(root, SELECTOR) ? [root] : [])
    .concat([...(root === doc ? page : own).querySelectorAll.call(root, SELECTOR)]);

  function tell(message) {
    if (!told.has(message)) {
      told.add(message);
      warn(message);
    }
  }

  // The new placeholders get their size at once: later the text in them would move before the eyes of the visitor.
  function place() {
    try {
      placed();
    } catch (e) {
      warn('the placeholders have no size', e); // the banner has to appear all the same
    }
  }

  function prepare(list) {
    list.forEach((el) => {
      const target = targetOf(el);
      const needed = members(target);
      if (!needed.length) {
        tell('unknown service or category "' + target + '": the element stays blocked');
      } else if (isScript(el)) {
        if (el.type !== 'text/plain' && needed.some(isOptional)) {
          tell('a script for "' + target + '" does not wait for the consent: it needs type="text/plain"');
        }
      } else if (isFrame(el) && !done.has(el) && !mayRun(el)) {
        // a page may copy a frame that was allowed, then the address is no mistake
        if (attribute(el, 'src') && /^https?:/i.test(el.src) && needed.some(isOptional) && !needed.some((id) => early.has(id))) {
          tell('a frame for "' + target + '" has loaded before the consent: its address belongs into data-fw-src instead of src');
        }
        hide(el);
      }
    });
    place();
  }

  const isOpen = (el) => !done.has(el) && mayRun(el) && isComplete(el);

  // Frames and images at once. The scripts of one target one after the other in the order of the page, no matter how many services or
  // page changes ask for it meanwhile; a script that hangs does not hold up those of other targets.
  function runAll() {
    const open = elements(doc).filter(isOpen);
    open.filter((el) => !isScript(el)).forEach((el) => {
      try {
        show(el);
      } catch (e) {
        warn('a blocked element failed', e);
      }
      done.add(el);
    });
    new Set(open.filter(isScript).map(targetOf)).forEach((target) => {
      const find = () => elements(doc).find((el) => isScript(el) && targetOf(el) === target && isOpen(el));
      const next = async () => {
        for (let el = find(); el; el = find()) {
          try {
            await run(el);
          } catch (e) {
            warn('a blocked element failed', e);
          }
          done.add(el);
        }
      };
      queues.set(target, (queues.get(target) || Promise.resolve()).then(next));
    });
  }

  function scan() {
    tidy();
    prepare(elements(doc));
    runAll();
  }

  const holds = (n) => n.nodeType === 1 && (own.matches.call(n, BOX) || elements(n).length > 0);

  return {
    start() {
      prepare(elements(doc));
      observer = new win.MutationObserver((changes) => {
        // while the browser reads the page, something new can complete an element seen before
        if (doc.readyState === 'loading' || changes.some((c) => [...c.addedNodes].concat([...c.removedNodes]).some(holds))) {
          scan();
        }
      });
      observer.observe(doc, { childList: true, subtree: true }); // some pages replace the whole document
      doc.addEventListener('DOMContentLoaded', scan);
    },
    stop() {
      observer.disconnect();
      doc.removeEventListener('DOMContentLoaded', scan);
    },
    // resolves when the scripts of this service have run
    release(id) {
      ready.add(id);
      early.add(id);
      runAll();
      return Promise.all([...queues.keys()].filter((target) => members(target).indexOf(id) >= 0).map((target) => queues.get(target)));
    },
    withhold(id) {
      ready.delete(id);
      // also those the page keeps outside of the document for the moment
      [...done].filter((el) => !isScript(el) && members(targetOf(el)).indexOf(id) >= 0).forEach((el) => {
        done.delete(el);
        try {
          if (isFrame(el)) {
            empty(el);
            hide(el);
          } else {
            own.removeAttribute.call(el, 'src');
          }
        } catch (e) {
          warn('an element could not be blocked again', e);
        }
      });
      place();
    },
  };
}
