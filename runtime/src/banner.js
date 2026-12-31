import { createBuilder } from './dom.js';
import { css, addStyles } from './style.js';

const UNITS = { y: 'year', mo: 'month', w: 'week', d: 'day', h: 'hour', min: 'minute' };
const COOKIE = 'M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4.500-4.500A4 4 0 0 1 12 3zM8.500 10h.01M9 15.500h.01M14.500 15h.01M12 11.500h.01';
const CROSS = 'M6 6l12 12M18 6L6 18';
const RIGHT_TO_LEFT = /^(ar|ckb|dv|fa|he|ps|sd|ug|ur|yi)(-|$)/;
const CLICKABLE = 'a[href],button,input,select,textarea,summary,label';
const ROOM = [280, 140]; // width and height: in a smaller frame too little of the text could be seen, so the placeholder is larger than it
const LOWEST = 60; // a placeholder that has to fit into a box is not made lower, and a lower box is a closed one
const EXEMPT = '!exempt'; // the switch for being counted without consent: no service has such a name
const KEYS = { PageDown: 0.9, PageUp: -0.9, ' ': 0.9, ArrowDown: 0.1, ArrowUp: -0.1, End: 1000, Home: -1000 }; // how many heights they scroll

// The visible part: first layer, settings, the button that opens them again, and the placeholders of blocked frames.
// Where the signal of the browser has decided, that button says so.
export function createBanner({ config, win, nonce, engine, act }) {
  const doc = win.document;
  const { h, link, rich } = createBuilder(doc, () => open('settings'));
  const design = config.design;
  const styles = css(design);
  const host = h('div', { 'data-fw-consent-banner': config.id, popover: 'manual' });
  const root = host.attachShadow({ mode: 'open' });
  const boxes = new Set();
  let layer = '';
  let opener = null; // what had the focus before the settings opened
  let wanted = new Set(); // the switches in the settings
  let own = '';
  let texts = {};
  let tabbed = false; // the last key was Tab
  let looking = 0;
  let resizing = 0;
  const listeners = [];
  const on = (...listener) => {
    listeners.push(listener);
    listener[0].addEventListener(...listener.slice(1));
  };

  addStyles(root, styles, win, nonce);

  function language() {
    const page = doc.documentElement.lang;
    for (const candidate of [own, page]) {
      const code = String(candidate || '').toLowerCase().replace('_', '-');
      const found = [code, code.split('-')[0]].find((c) => c && Object.prototype.hasOwnProperty.call(config.texts, c));
      if (found) {
        return found;
      }
    }
    return config.defaultLanguage;
  }

  const speech = () => ({ lang: language(), dir: RIGHT_TO_LEFT.test(language()) ? 'rtl' : 'ltr' });

  function icon(path) {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const line = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
    Object.entries({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })
      .forEach((a) => svg.setAttribute(a[0], a[1]));
    line.setAttribute('d', path);
    svg.append(line);
    return svg;
  }

  const button = (kind, label, click) => h('button', { type: 'button', class: kind, click }, label);
  const serviceText = (id) => (texts.services || {})[id] || {};
  const categoryText = (id) => (texts.categories || {})[id] || {};
  const legalLinks = () => [['privacyUrl', 'privacyLabel'], ['imprintUrl', 'imprintLabel']].filter((l) => texts[l[0]] && texts[l[1]]).map((l) => link(texts[l[0]], texts[l[1]]));

  function duration(value) {
    const m = /^(\d+)(y|mo|w|d|h|min)$/.exec(value || '');
    if (m) {
      try {
        return new Intl.NumberFormat(language(), { style: 'unit', unit: UNITS[m[2]], unitDisplay: 'long' }).format(+m[1]);
      } catch (e) {
        return m[0];
      }
    }
    return value === 'session' ? texts.session : value === 'persistent' ? texts.persistent : '';
  }

  function countries(codes) {
    try {
      const names = new Intl.DisplayNames([language()], { type: 'region' });
      return codes.map((code) => names.of(code)).join(', ');
    } catch (e) {
      return codes.join(', ');
    }
  }

  function facts(service) {
    const t = serviceText(service.id);
    const stored = service.storage.map((entry) => entry.name + (duration(entry.duration) ? ' (' + duration(entry.duration) + ')' : '')).join(', ');
    const rows = [[texts.purpose, t.purpose], [texts.provider, [service.provider, service.address].filter(Boolean).join(', ')], [texts.recipients, t.recipients], [texts.country, countries(service.countries)], [texts.transfer, t.transfer], [texts.retention, t.retention], [texts.storage, stored]]
      .filter((row) => row[0] && row[1]);
    return [h('dl', null, ...[].concat(...rows.map((row) => [h('dt', null, row[0]), h('dd', null, row[1])]))),
      service.privacyUrl && texts.privacyPolicy && h('p', { class: 'i' }, link(service.privacyUrl, texts.privacyPolicy))];
  }

  // A switch is on or off. A category can also be on in part, which only a plain checkbox can say.
  function toggle(id, role, label, change) {
    const input = h('input', { type: 'checkbox', role, 'data-id': id, 'aria-label': label, change });
    return h('label', null, input, h('span', { class: 'k', 'aria-hidden': 'true' }));
  }

  const servicesOf = (category) => config.services.filter((s) => s.category === category);
  const targetsOf = (category) => (servicesOf(category).length ? servicesOf(category).map((s) => s.id) : [category]);

  // who agrees to Matomo is counted anyway
  const needs = (id) => serviceById(id).dependsOn.concat((act.exempt() || {}).service === id ? [EXEMPT] : []);

  function choose(ids, on) {
    // a service comes with those it depends on, and goes with them
    const related = (id) => (on ? needs(id) : config.services.map((s) => s.id).filter((other) => needs(other).indexOf(id) >= 0));
    const list = ids.slice();
    for (let i = 0; i < list.length; i++) {
      wanted[on ? 'add' : 'delete'](list[i]);
      related(list[i]).filter((id) => list.indexOf(id) < 0 && (id === EXEMPT || engine.optional().indexOf(id) >= 0)).forEach((id) => list.push(id));
    }
    paint();
  }

  const serviceById = (id) => config.services.find((s) => s.id === id) || { dependsOn: [] };

  function paint() {
    root.querySelectorAll('input').forEach((input) => {
      const id = input.getAttribute('data-id');
      const targets = config.categories.some((c) => c.id === id) ? targetsOf(id) : [id];
      const on = targets.filter((t) => wanted.has(t)).length;
      input.checked = on === targets.length;
      input.indeterminate = on > 0 && on < targets.length;
    });
  }

  // Matomo measures without consent here: what it does, and the way to object
  function exemptBox() {
    return h('section', { class: 'g' },
      h('div', { class: 'r' }, h('h3', null, texts.exemptTitle), toggle(EXEMPT, 'switch', texts.exemptTitle, (e) => choose([EXEMPT], e.target.checked))),
      h('div', { class: 't' }, ...rich(texts.exemptNote || [])));
  }

  function categoryBox(category) {
    const t = categoryText(category.id);
    const services = servicesOf(category.id);
    return h('section', { class: 'g', 'data-category': category.id },
      h('div', { class: 'r' }, h('h3', null, t.title), category.required ? h('span', { class: 'm' }, texts.required)
        : toggle(category.id, '', t.title, (e) => choose(targetsOf(category.id), e.target.checked))),
      h('div', { class: 't' }, ...rich(t.description || [])),
      services.length > 0 && h('details', null, h('summary', null, texts.servicesLabel + ' (' + services.length + ')'), ...services.map((service) => h('div', { class: 'v', 'data-service': service.id },
        h('div', { class: 'r' }, h('h4', null, serviceText(service.id).name || service.id), !category.required
          && toggle(service.id, 'switch', serviceText(service.id).name || service.id, (e) => choose([service.id], e.target.checked))),
        ...facts(service)))));
  }

  function decide(ids, from, counts) {
    const back = opener;
    close();
    act.decide(ids, from, counts);
    showOpener();
    restoreFocus(back);
  }

  // A framework that builds the whole page again takes the banner out.
  function attach() {
    if (!host.isConnected) {
      const dialog = root.querySelector('.w.modal');
      if (dialog) {
        dialog.open = false; // it was modal until the page took it out
      }
      doc.documentElement.append(host);
      raise();
      hold();
    }
  }

  // Beside an open dialog of the page nothing can be clicked, and a video in full screen is not disturbed: the banner stays below until that ends.
  function isBehind() {
    const full = doc.fullscreenElement;
    if (full && !full.contains(host)) {
      return true;
    }
    try {
      return !!doc.querySelector('dialog:modal');
    } catch (e) {
      return false; // an older browser
    }
  }

  // In the browser's top layer no z-index, transform or overflow of the page counts. Older browsers have none and do without.
  function raise(keep) {
    try {
      if (!isBehind()) {
        const isUp = host.matches(':popover-open');
        if (isUp && !keep) {
          host.hidePopover();
        }
        if (!isUp || !keep) {
          host.showPopover();
        }
      }
    } catch (e) {
      // the z-index has to do
    }
  }

  const isSeen = (el) => el.getClientRects().length > 0
    && (!el.checkVisibility || el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true }));

  // Behind a modal dialog the browser keeps the page out of reach for Tab key, screen reader and scripts, and leaves no trace in the
  // page that a copy of it could keep. Only as long as the dialog can be seen: where a filter in the browser hides it, or the page takes
  // it out for good, the page stays usable. again: it goes above what the page has opened meanwhile. Closing gives the focus back to the
  // page for a moment, which may open something again, so this ends at some point. Settings somebody asks for come above a dialog of the page.
  let lifts = 20;
  function hold(again) {
    const dialog = root.querySelector('.w.modal');
    if (!watch || !dialog || !dialog.showModal) {
      return;
    }
    const seen = host.isConnected && isSeen(dialog); // not the box in it: that one starts invisible, because it fades in
    const at = root.activeElement;
    const waits = layer !== 'settings' && isBehind();
    try {
      if (dialog.open && (!seen || (again && !isBehind() && lifts-- > 0))) {
        dialog.close();
      }
      if (seen && !dialog.open && !waits) {
        dialog.showModal();
        (at || dialog).focus({ preventScroll: true });
      }
    } catch (e) {
      // the page has changed these functions: the dialog can be used all the same
    }
  }
  const watch = win.ResizeObserver && new win.ResizeObserver(() => hold());

  function restoreFocus(back) {
    const target = back === 'opener' ? root.querySelector('.o') : back;
    const { body } = doc;
    if (target && target !== body && target.isConnected && target.focus) {
      target.focus({ preventScroll: true }); // in vain where it cannot be seen any more
    }
    if (body && !body.hasAttribute('tabindex') && (!doc.activeElement || doc.activeElement === body)) {
      // the next Tab starts at the top of the page, not behind the place where the banner was
      body.tabIndex = -1;
      body.focus({ preventScroll: true });
      body.removeAttribute('tabindex');
    }
  }

  const isStuck = (el) => !!el && el !== doc.body && (/fixed|sticky/.test(win.getComputedStyle(el).position) || isStuck(el.parentElement));

  // What of the page lies below the button and cannot be scrolled out from under it: a link at the end of the page or in a fixed bar.
  function isInTheWay(button) {
    const r = button.getBoundingClientRect();
    if (r.top < 0) {
      return true; // outside the window is no place for it
    }
    const end = win.innerHeight + win.scrollY >= doc.documentElement.scrollHeight - 2;
    const steps = [0.1, 0.3, 0.5, 0.7, 0.9];
    return !!doc.elementsFromPoint && steps.some((y) => [0.1, 0.5, 0.9]
      .some((x) => doc.elementsFromPoint(r.left + r.width * x, r.top + r.height * y)
        .some((el) => el !== host && el.closest(CLICKABLE) && (end || isStuck(el)))));
  }

  const ticks = () => win.performance.now(); // unlike the clock it neither jumps nor stands still
  let cameBack = -Infinity;
  let sunk = false; // below a dialog that cannot be found

  // Whoever goes through the page with the Tab key sees where they are: what covers the focus fades until it has moved on.
  function makeWay() {
    looking = 0;
    const button = root.querySelector('.o');
    if (button) {
      const lift = (i) => button.style.setProperty('--up', i);
      const free = [0, 1, 2, 3, 4].find((i) => {
        lift(i);
        return !isInTheWay(button);
      });
      lift(free || 0);
    }
    let el = tabbed ? doc.activeElement : null;
    while (el && el !== host && el.shadowRoot && el.shadowRoot.activeElement) {
      el = el.shadowRoot.activeElement;
    }
    let at = el && el !== host && el !== doc.body && el.getBoundingClientRect();
    if (at && (at.bottom <= 0 || at.top >= win.innerHeight)) {
      at = null; // scrolled out of the window
    }
    root.querySelectorAll('.w:not(.modal) .d,.o').forEach((cover) => {
      const r = cover.getBoundingClientRect();
      const was = cover.classList.contains('away');
      // a strip of the element that is still to be seen helps nobody
      const x = at && Math.min(at.width / 2, 8);
      const y = at && Math.min(at.height / 2, 8);
      if (!cover.classList.toggle('away', !!at && at.left >= r.left - x && at.right <= r.right + x
        && Math.max(at.top, 0) > r.top - y && Math.min(at.bottom, win.innerHeight) < r.bottom + y) && was) {
        cameBack = ticks();
      }
    });
    boxes.forEach(fitAgain);
    hold(); // the page may have become visible, or a filter has hidden the banner
    if (sunk) {
      sunk = false;
      raise(true); // that dialog may have closed
      if (layer) {
        sink();
      }
    }
  }

  function makeWaySoon() {
    clearTimeout(looking);
    looking = setTimeout(makeWay, 100);
  }

  let width = win.innerWidth;
  function resized() {
    makeWaySoon();
    clearTimeout(resizing);
    // on phones the height changes with every bar that comes and goes
    resizing = setTimeout(() => {
      if (width !== win.innerWidth) {
        width = win.innerWidth;
        measure([...boxes]);
      }
    }, 100);
  }

  // The privacy notice and the imprint stay readable: no dialog in front of them, also when a campaign or a language adds parameters.
  function isLegalPage() {
    return [texts.privacyUrl, texts.imprintUrl].filter(Boolean).some((url) => {
      try {
        const there = new URL(url, doc.baseURI);
        const here = new URL(win.location.href);
        const path = (address) => address.pathname.replace(/\/$/, '');
        return there.origin === here.origin && path(there) === path(here)
          && [...there.searchParams].every((p) => here.searchParams.getAll(p[0]).indexOf(p[1]) >= 0);
      } catch (e) {
        return false;
      }
    });
  }

  function firstLayer() {
    const all = engine.optional();
    const layout = design.layout === 'dialog' && isLegalPage() ? 'box' : design.layout;
    // The first paragraph says that nothing starts without consent. What is an exception from that stands right behind it, where nobody has to scroll.
    // A text of one's own may be no paragraph at all or go on in a list: then it stands before the next paragraph, or at the end.
    const intro = texts.intro || [];
    const next = intro.findIndex((node, i) => i > 0 && node[0] === 'p' && typeof node !== 'string');
    const at = next < 0 ? intro.length : next;
    const text = act.exempt() ? [...intro.slice(0, at), ...(texts.exemptIntro || []), ...intro.slice(at)] : intro;
    const compact = layout === 'bar' && design.compact === true;
    const settings = button(compact ? 'q' : 's', texts.settings, () => open('settings'));
    return frame(layout + ' ' + design.position + (compact ? ' compact' + (design.closeButton ? ' closes' : '') : ''), layout === 'dialog', texts.title,
      [h('div', { class: 't' }, ...rich(text))],
      [button('b', texts.reject, () => decide([], 'banner')), button('b', texts.accept, () => decide(all, 'banner')), ...(compact ? [] : [settings])],
      design.closeButton ? [texts.closeReject, () => decide([], 'banner')] : null, [...(compact ? [settings] : []), ...legalLinks()], compact);
  }

  function settingsLayer() {
    const choice = engine.getChoice();
    // The switch against being measured without consent counts with every button. Only "Reject" does not switch it on: that would be more, not less.
    const objects = () => (act.exempt() && !wanted.has(EXEMPT) ? false : undefined);
    return frame('settings', true, texts.settingsTitle, [
      h('div', { class: 't' }, ...rich(texts.settingsIntro || [])),
      choice.status === 'gpc' && texts.gpcNote && h('p', { class: 'n' }, texts.gpcNote),
      act.exempt() && exemptBox(), // first, so that the way to object is easy to find
      ...config.categories.map(categoryBox),
      h('div', { class: 'l' }, ...legalLinks()),
      choice.id && texts.proofId && h('p', { class: 'id' }, texts.proofId + ': ' + choice.id),
    ], [button('b', texts.reject, () => decide([], 'settings', objects())), button('b', texts.accept, () => decide(engine.optional(), 'settings')), button('b save', texts.save, () => decide([...wanted], 'settings', act.exempt() ? wanted.has(EXEMPT) : undefined))],
    [texts.close, leaveSettings]);
  }

  // links: outside of the part that scrolls, so they can always be seen; linksLast: they stand below the buttons, and the Tab key takes the same way
  function frame(kind, modal, title, content, buttons, closing, links = [], linksLast = false) {
    const names = { role: 'dialog', 'aria-modal': modal && 'true', 'aria-labelledby': 'fwcc-title' };
    const below = links.length > 0 && h('div', { class: 'l' }, ...links);
    const dialog = h('div', { class: 'd', ...(modal ? {} : { tabindex: '-1', ...names }) },
      h('div', { class: 'h' }, h('h2', { id: 'fwcc-title' }, title),
        closing && h('button', { type: 'button', class: 'x', 'aria-label': closing[0], title: closing[0], click: closing[1] }, icon(CROSS))),
      h('div', { class: 'c' }, ...content), !linksLast && below, h('div', { class: 'f' }, ...buttons), linksLast && below);
    // the browser closes a dialog with Escape or the way back of a phone: the first layer stays, the settings close as with their button
    const cancel = (e) => {
      e.preventDefault();
      escape();
    };
    const stay = (e) => e.preventDefault(); // a press beside the text does not take the focus out of it
    return modal ? h('dialog', { class: 'w modal ' + kind, tabindex: '-1', ...names, closedby: kind !== 'settings' && 'none', ...speech(), wheel: keepScrolling, touchmove: keepScrolling, cancel, close: () => hold() }, h('div', { class: 'backdrop', mousedown: stay }), dialog)
      : h('div', { class: 'w ' + kind, ...speech() }, dialog);
  }

  function escape() {
    if (layer === 'settings') {
      leaveSettings();
    }
  }

  function leaveSettings() {
    if (act.asks()) {
      open('first');
      return;
    }
    const back = opener;
    close();
    showOpener();
    restoreFocus(back);
  }

  function clear(selector) {
    root.querySelectorAll(selector).forEach((el) => el.remove());
  }

  function close() {
    clear('.w');
    layer = '';
    opener = null;
  }

  function showOpener() {
    attach();
    clear('.o');
    // California wants a website to show that it has followed the signal of the browser
    const done = engine.getChoice().status === 'gpc' && texts.gpcDone;
    if ((design.reopen === 'icon' || done) && !layer) {
      root.append(h('button', { type: 'button', class: 'o ' + design.reopenSide + (done ? ' e' : ''), 'aria-label': [done, texts.reopen].filter(Boolean).join('. '), title: texts.reopen, ...speech(), click: () => open('settings') },
        icon(COOKIE), done && h('span', null, done)));
    }
    makeWaySoon();
  }

  const panel = () => root.querySelector('.w.modal') || root.querySelector('.d'); // what has the role and the name

  // the switch shows what counts: an objection includes the service
  function startExempt() {
    const exempt = act.exempt();
    if (exempt && exempt.isOn) {
      wanted.add(EXEMPT);
    } else if (exempt) {
      choose([EXEMPT], false);
    }
  }

  // The visitor may be busy with what lies below, or press twice: until half a second after a layer can be seen, a press on it chooses nothing.
  function guard() {
    const seen = () => {
      cameBack = ticks();
    };
    cameBack = ticks() + 500; // ends in any case
    act.drawn().then(seen, seen);
  }

  function open(which) {
    attach();
    let page = doc.activeElement;
    const inside = page === host;
    while (!inside && page && page.shadowRoot && page.shadowRoot.activeElement) {
      page = page.shadowRoot.activeElement; // the button of a placeholder, not the placeholder
    }
    const isNew = !layer;
    if (isNew) {
      raise(); // above what the page has opened meanwhile
    }
    if (layer !== which && !config.preview) {
      guard();
    }
    if (which === 'settings' && !layer) {
      opener = inside ? 'opener' : page;
      wanted = new Set(act.allowed());
    } else if (which === 'settings' && layer === 'first') {
      opener = inside || page === doc.body ? opener : page; // a link of the page beside the box
      wanted = new Set();
    }
    const back = opener;
    if (which === 'settings' && layer !== which) {
      startExempt();
      act.opened();
    }
    texts = config.texts[language()];
    clear('.w');
    clear('.o');
    layer = which;
    opener = back;
    root.append(which === 'settings' ? settingsLayer() : firstLayer());
    // It fades in, and stays a layer of its own: for the browser the largest element of the page is then still one of the page, not a text of the banner.
    // The preview starts again with every change.
    if (isNew && which === 'first' && !config.preview) {
      root.lastElementChild.classList.add('new');
    }
    paint();
    const dialog = root.querySelector('.w.modal .d');
    if (dialog && isNew && which === 'first' && !inside && page !== doc.body) {
      opener = page; // the dialog takes the focus from whoever is typing, who goes on there after the decision
    }
    if (dialog && watch) {
      watch.disconnect();
      watch.observe(dialog);
    }
    hold();
    makeWaySoon();
    // whoever is typing in the page keeps the focus when the banner appears by itself, unless it covers the page
    if (dialog || inside || !page || page === doc.body || page === doc.documentElement) {
      panel().focus({ preventScroll: true });
    }
    sink();
  }

  // An open dialog inside a component of the page cannot be found, only noticed: nothing of the banner can be hit. Then it goes below, too.
  function sink() {
    const r = root.querySelector('.d').getBoundingClientRect();
    sunk = false;
    try {
      // without a size the page is still hidden, which says nothing
      if (r.width && !root.querySelector('.w.modal') && host.matches(':popover-open') && doc.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) !== host) {
        host.hidePopover();
        sunk = true;
      }
    } catch (e) {
      // no top layer in this browser
    }
  }

  // What has faded comes back before it can be used: a press on something that can hardly be seen decides nothing, nor does one right
  // after that, which was meant for what lay below.
  let faded = false;
  const isEarly = () => ticks() - cameBack < 500;
  const isFaded = (e) => !!(e.target.closest && e.target.closest('.away'));
  on(root, 'pointermove', (e) => {
    if (isFaded(e) && (e.movementX !== 0 || e.movementY !== 0)) {
      tabbed = false;
      makeWay();
    }
  });
  on(root, 'pointerdown', (e) => {
    faded = isFaded(e) || isEarly();
  }, true);
  on(root, 'pointercancel', () => {
    faded = false; // it scrolls: no click follows
  }, true);
  on(root, 'click', (e) => {
    // A finger that went down on the page and up on the banner makes a click here, without a press. The keyboard has no detail.
    if (faded || (e.detail > 0 && isEarly())) {
      e.preventDefault();
      e.stopPropagation();
    }
    faded = false;
  }, true);

  on(root, 'keydown', (e) => {
    faded = false;
    if (!layer) {
      return;
    }
    if (e.key === 'Escape' && root.querySelector('.w.modal')) {
      e.stopPropagation();
      e.preventDefault(); // else the browser closes the dialog, or the one below it
      escape();
    } else if (e.key === 'Tab' && root.querySelector('.w.modal')) {
      const items = [...root.querySelectorAll('.d a[href],.d button,.d input,.d summary')].filter((el) => {
        const details = el.closest('details');
        return !details || details.open || el.localName === 'summary';
      });
      const first = items[0];
      const last = items[items.length - 1];
      const now = root.activeElement;
      if (e.shiftKey ? now === first || now === panel() : now === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    } else if (KEYS[e.key] && !e.altKey && root.querySelector('.w.modal') && (e.key !== ' ' || root.activeElement === panel())) {
      const area = scrollArea();
      if (!area || !area.contains(root.activeElement)) {
        e.preventDefault();
        if (area) {
          area.scrollBy(0, KEYS[e.key] * area.clientHeight * (e.key === ' ' && e.shiftKey ? -1 : 1));
        }
      }
    }
  });

  // The page behind a dialog stays where it is. Switching off its overflow would move some pages, so the scrolling is kept here.
  const scrollArea = () => [...root.querySelectorAll('.w.modal .c,.w.modal .d')].find((el) => el.scrollHeight > el.clientHeight + 1);
  function keepScrolling(e) {
    const zooms = e.ctrlKey || (e.touches && e.touches.length > 1) || (win.visualViewport && win.visualViewport.scale > 1);
    const area = scrollArea();
    // at its end the text would hand the wheel on to the page in some browsers
    const isAtEnd = area && e.deltaY && (e.deltaY > 0 ? area.scrollTop + area.clientHeight >= area.scrollHeight - 1 : area.scrollTop <= 0);
    if (e.cancelable && !zooms && (isAtEnd || !(area && area.contains(e.target)))) {
      e.preventDefault();
    }
  }

  const listen = (target, name, fn) => on(target, name, fn, { capture: true, passive: true });
  ['close', 'fullscreenchange'].forEach((name) => listen(doc, name, () => { // a dialog of the page has closed, a video has left the full screen
    if (host.isConnected) {
      raise(true);
      hold();
    }
  }));
  listen(doc, 'toggle', (e) => {
    if (e.newState === 'open' && e.target !== host && e.target.popover) {
      hold(true); // the page has opened it above the dialog, where it cannot be used
    }
  });
  listen(doc, 'keydown', (e) => {
    tabbed = tabbed || /^(Tab|Arrow)/.test(e.key);
  });
  listen(doc, 'pointerdown', () => {
    tabbed = false;
  });
  ['focusin', 'pointerdown', 'click', 'keyup', 'scroll'].forEach((name) => listen(doc, name, makeWaySoon));
  listen(doc, 'transitionend', () => looking || makeWaySoon()); // some pages never stop moving: that must not put it off for ever
  listen(win, 'resize', resized);
  listen(win, 'load', () => measure([...boxes])); // the styles of the page may come later than this script

  on(doc, 'click', (e) => {
    const target = e.target && e.target.closest && e.target.closest('[data-fw-consent-open],a[href="#fw-consent"]');
    if (target) {
      e.preventDefault();
      open('settings');
    }
  });

  function fillPlaceholder(box) {
    const { shade, target, handlers } = box;
    const service = serviceById(target);
    const name = serviceText(target).name || categoryText(target).title || target;
    const fill = (text) => String(text || '').replace('{service}', name).replace('{provider}', service.provider || name);
    [...shade.childNodes].filter((n) => n.localName !== 'style').forEach((n) => n.remove());
    shade.append(h('div', { class: 'p', ...speech() }, h('h3', null, fill(texts.placeholderTitle)), h('p', { class: 'm' }, fill(texts.placeholderText)),
      h('div', { class: 'f' }, button('b', texts.once, handlers.once), button('b', texts.always, handlers.always)),
      h('div', { class: 'l' }, service.privacyUrl && texts.privacyPolicy && link(service.privacyUrl, texts.privacyPolicy), button('q', texts.settings, () => open('settings')))));
  }

  function refresh() {
    texts = config.texts[language()];
    boxes.forEach((box) => (box.el.isConnected ? fillPlaceholder(box) : boxes.delete(box)));
    fit([...boxes].map((box) => box.el));
    if (layer) {
      open(layer);
    } else if (root.querySelector('.o')) {
      showOpener();
    }
  }

  texts = config.texts[language()];
  // beside the body, not in it: a page that builds its body itself neither trips over the banner nor removes it
  attach();
  // Without it nobody could choose or withdraw. A page that takes it out again and again wins in the end.
  let left = 20;
  let html = null;
  const watchPage = new win.MutationObserver(() => {
    const isNew = !!doc.documentElement && watchHtml(); // also when the new page has called the banner already
    if (left > 0 && doc.documentElement && (isNew || !host.isConnected)) {
      left--;
      if (isNew) {
        // The page has written itself again. document.write() has taken all listeners away, also those of the buttons: nothing could be
        // chosen, and the page would stay locked behind the dialog.
        listeners.forEach((l) => l[0].addEventListener(...l.slice(1))); // one that is still there does not count twice
        act.rewritten();
        if (layer) {
          open(layer);
        } else {
          showOpener();
        }
      } else {
        attach();
      }
    }
  });
  function watchHtml() {
    const isNew = html !== doc.documentElement;
    if (isNew) {
      html = doc.documentElement;
      watchPage.observe(html, { childList: true });
    }
    return isNew;
  }
  watchPage.observe(doc, { childList: true });
  watchHtml();

  const place = (box, values) => Object.keys(values).forEach((name) => box.style.setProperty('--fwcc-' + name, values[name]));

  // Many pages keep a video in a box of a fixed shape. Where that cuts off what is larger, the placeholder scrolls inside it. A box that is
  // closed (an accordion) takes its height from the placeholder when it opens, and in one that scrolls everything can be reached.
  function shrink(box) {
    const outer = box.parentElement;
    if (outer && outer !== doc.body && outer.clientHeight > LOWEST && /hidden|clip/.test(win.getComputedStyle(outer).overflowY) && !box.style.getPropertyValue('--fwcc-position')) {
      const beyond = () => box.getBoundingClientRect().bottom - outer.getBoundingClientRect().bottom;
      if (beyond() > 1) {
        place(box, { min: '0', height: '100%' });
      }
      if (beyond() > 1) {
        place(box, { height: Math.max(box.offsetHeight - beyond(), LOWEST) + 'px' });
      }
    }
  }

  // Smaller letters first, what is still too much scrolls. First all changes, then all questions: the browser lays out the page only once.
  function fit(list) {
    list.forEach(shrink);
    const parts = list.map((box) => box.shadowRoot.querySelector('.p')).filter(Boolean);
    parts.filter((text) => text.classList.contains('low')).forEach((text) => text.classList.remove('low'));
    parts.filter((text) => text.scrollHeight > text.clientHeight + 1).forEach((text) => text.classList.add('low'));
  }
  const sizes = win.ResizeObserver && new win.ResizeObserver((entries) => fit(entries.map((entry) => entry.target)));

  // The box around a placeholder that had to become smaller may have room by now, as in a text that is opened with "read more".
  function fitAgain({ el, shade, room }) {
    // a closed box says nothing about its room: opened again it is as high as before
    if (room && el.isConnected && el.style.getPropertyValue('--fwcc-height') !== (room.height || '') && (el.parentElement || {}).clientHeight > LOWEST) {
      const text = shade.querySelector('.p');
      const at = text.scrollTop;
      place(el, room);
      fit([el]);
      text.scrollTop = at;
    }
  }

  // A frame that lies over its box (position: absolute) and fills it: the placeholder takes the same place.
  function fillsParent(el) {
    const outer = el.parentElement;
    return !!outer && win.getComputedStyle(el).position === 'absolute' && /relative|absolute|fixed|sticky/.test(win.getComputedStyle(outer).position)
      && (!el.offsetWidth || el.offsetWidth >= outer.clientWidth * 0.9);
  }

  // The placeholder takes exactly the room of the frame, so that nothing in the page moves when one takes the place of the other.
  function roomOf(el) {
    const { width, height } = el.getBoundingClientRect(); // with fractions, but also with what the page has turned or scaled
    const [wide, high] = [[el.offsetWidth, width], [el.offsetHeight, height]].map(([whole, exact]) => (Math.abs(exact - whole) < 1 ? exact : whole));
    if (wide >= ROOM[0] && high >= ROOM[1]) {
      const own = win.getComputedStyle(el);
      return { display: /^inline/.test(own.display) ? 'inline-block' : 'block', width: '100%', max: wide + 'px', least: `min(100%,${wide}px)`, height: high + 'px', min: '0', margin: own.margin, align: own.verticalAlign, float: own.float, overflow: 'hidden' };
    }
    const says = (name) => (/%/.test(el.getAttribute(name)) ? 0 : parseInt(el.getAttribute(name), 10) || 0);
    return { display: '', width: '', least: '', height: '', min: Math.max(high || says('height'), 180) + 'px', max: says('width') > 0 ? says('width') + 'px' : 'none', margin: '', align: '', float: '', overflow: '' };
  }

  const widthAround = (el) => (el.parentElement ? el.parentElement.clientWidth : 0);

  // All in one go: beside a placeholder that still has its old size a frame would not get the one it is to have. And the browser lays out the
  // page once and not for each of them.
  function measure(list) {
    const found = list.filter(({ el, room }) => el.isConnected && !(room && room.position));
    found.forEach(({ el, handlers }) => {
      place(el, { display: 'none' });
      handlers.reveal();
    });
    let rooms = [];
    try {
      rooms = found.map(({ frame, room }) => {
        if (!room && fillsParent(frame)) {
          return { display: '', position: 'absolute', inset: '0' };
        }
        return room && !frame.offsetWidth ? room : roomOf(frame); // without a size the page hides it at the moment
      });
      found.forEach((entry) => {
        entry.wide = widthAround(entry.frame);
      });
    } finally { // whatever happened: no frame stays in sight, and no placeholder out of it
      found.forEach((entry, i) => {
        entry.handlers.conceal();
        entry.room = rooms[i] || entry.room || { display: '' };
        place(entry.el, entry.room);
      });
    }
    fit(found.map(({ el }) => el));
    return found;
  }

  // The element around a frame: a column that gets narrower, a tab that opens. Before the browser draws that.
  const around = win.ResizeObserver && new win.ResizeObserver((entries) => {
    const changed = new Set(entries.map((entry) => entry.target));
    const found = [...boxes].filter(({ frame, wide }) => changed.has(frame.parentElement) && widthAround(frame) !== wide);
    if (found.length) {
      // measuring makes that element higher or lower, and the browser would report an error for being told so in here
      const outer = new Set(found.map(({ frame }) => frame.parentElement));
      outer.forEach((el) => around.unobserve(el));
      measure(found);
      win.requestAnimationFrame(() => outer.forEach((el) => around.observe(el)));
    }
  });

  return {
    open,
    // new placeholders stand in the page now
    placed() {
      measure([...boxes].filter(({ room }) => !room)).forEach(({ el, frame }) => {
        if (sizes) {
          sizes.observe(el);
          around.observe(frame.parentElement || el);
        }
      });
    },
    // the settings with these services switched on; nothing is allowed before "save"
    propose(ids) {
      open('settings');
      choose(ids, true);
    },
    pageChanged() {
      if (layer) {
        attach();
      }
      // the privacy notice stays readable, also where the page changes without loading
      if (layer === 'first' && design.layout === 'dialog' && !!root.querySelector('.w.modal') === isLegalPage()) {
        open('first');
      }
    },
    // It is known now which exceptions count: what is open already shows them, and keeps what the visitor has switched meanwhile.
    regionKnown() {
      if (layer) {
        startExempt();
        open(layer);
      }
    },
    language,
    showOpener,
    isOpen: () => !!layer,
    close() {
      close();
      showOpener();
    },
    setLanguage(code) {
      own = code;
      refresh();
    },
    placeholder(el, handlers) {
      const box = h('div', { 'data-fw-consent-placeholder': el.getAttribute('data-fw-consent') });
      const shade = box.attachShadow({ mode: 'open' });
      addStyles(shade, styles, win, nonce);
      const entry = { el: box, frame: el, shade, room: null, wide: 0, target: el.getAttribute('data-fw-consent'), handlers };
      boxes.add(entry);
      fillPlaceholder(entry);
      return box;
    },
  };
}
