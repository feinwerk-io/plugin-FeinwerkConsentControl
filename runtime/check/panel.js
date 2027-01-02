// The panel on the website with what the check has found so far.

import { createBuilder } from '../src/dom.js';
import { addStyles } from '../src/style.js';

const NARROW = 900; // px: below this the panel does not fit beside the banner, or covers too much of the page
const ORDER = ['other', 'code', 'twice', 'body', 'google', 'early', 'unlisted', 'mark', 'target', 'tool', 'policy'];

const STYLES = `
:host{all:initial!important;position:fixed!important;z-index:2147483645!important;inset:16px 16px auto auto!important;width:min(24em,calc(100vw - 32px))!important;font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif!important;color-scheme:light!important}
:host(.low){inset:auto 16px 16px auto!important}
:host(.low) .d{max-height:min(calc(100vh - 32px),max(16em,calc(100vh - 10em)))}
:host(.left){inset:16px auto auto 16px!important}
:host(.low.left){inset:auto auto 16px 16px!important}
:host(.up){margin-bottom:64px!important}
[hidden]{display:none!important}
:host(.small){width:auto!important}
*{box-sizing:border-box}
.d{display:flex;flex-direction:column;max-height:calc(100vh - 32px);background:#fff;color:#1f2328;border:1px solid #8c959f;border-radius:8px;box-shadow:0 8px 32px rgba(0,0,0,.24)}
.h{display:flex;align-items:center;gap:.75em;padding:.625em .75em .625em 1em}
h2{margin:0;flex:1;font-size:1.0625em;font-weight:650}
.s{font-weight:500}
.s button{display:block;margin-top:.5em;font-weight:400}
.c{overflow:auto;padding:0 1em .25em}
p,ul{margin:0 0 .75em}
ul{padding-inline-start:1.25em}
li{margin-bottom:.5em;overflow-wrap:anywhere}
.m{color:#57606a;font-size:.875em}
button{font:inherit;color:inherit;background:#fff;border:1px solid #8c959f;border-radius:6px;min-height:2.25em;padding:.25em .75em;cursor:pointer}
button:hover{background:#f6f8fa}
button:focus-visible,summary:focus-visible{outline:3px solid #1f4e79;outline-offset:2px}
.f{padding:.5em 1em .875em}
summary{cursor:pointer;min-height:24px}
details{margin-bottom:.75em}
@media (prefers-color-scheme:dark){:host{color-scheme:dark!important}.d,button{background:#1f2328;color:#f0f0f0}button:hover{background:#2d333b}.m{color:#adbac7}button:focus-visible,summary:focus-visible{outline-color:#8fc0f5}}
@media print{:host{display:none!important}}
`;

// %s and %1$s, %2$s ... as in Matomo's own texts
export const fill = (text, ...values) => {
  let next = 0;
  return String(text || '').replace(/%(?:(\d+)\$)?s/g, (all, number) => {
    const value = values[number ? number - 1 : next++];
    return value === undefined ? '' : value;
  });
};

// What matters most comes first.
const sort = (findings) => findings.slice().sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));

// A finding in words. Also an unknown kind leaves no empty line.
export const describe = (texts, finding) => fill(texts[finding.kind] || finding.kind, finding.name, finding.details.join(', '));

export function createPanel({ win, texts, nonce, memory, end, accept }) {
  const doc = win.document;
  const { h } = createBuilder(doc);
  const host = h('div', { 'data-fw-check': true, role: 'region', 'aria-label': texts.title });
  const root = host.attachShadow({ mode: 'open' });
  const step = h('div');
  const status = h('p', { role: 'status' });
  const list = h('div');
  const body = h('div', { class: 'c' });
  const foot = h('div', { class: 'f' }, h('button', { type: 'button', click: (e) => e.detail > 1 || end() }, texts.end));
  const fold = h('button', { type: 'button', 'aria-expanded': 'true', click: () => { resize(!body.hidden); memory.setSmall(body.hidden); } }, texts.less);
  const title = h('h2', null, texts.title);
  const observer = new win.MutationObserver(() => makeWay());
  let watched = null; // what the banner consists of
  let found = 0;
  let shown = '';

  function resize(isSmall) {
    body.hidden = foot.hidden = isSmall;
    fold.setAttribute('aria-expanded', String(!isSmall));
    fold.textContent = isSmall ? texts.more : texts.less;
    title.textContent = isSmall ? fill(texts.found, found) : texts.title;
    host.classList.toggle('small', isSmall);
    makeWay();
  }

  const find = (selector) => watched && watched.querySelector(selector);

  // Where something really stands: in Arabic or Hebrew, left and right of the banner are the other way round.
  function isRight(el) {
    const { left, width } = el ? el.getBoundingClientRect() : {};
    return left + width / 2 > win.innerWidth * 0.55; // in the middle is not right
  }

  function touches(el) {
    const [a, b] = [host.getBoundingClientRect(), el.getBoundingClientRect()];
    return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  }

  // As long as the banner is open, both have to be in reach: where it stands, the panel makes way. After that it stands at the bottom, as the menu of a page is often at the top
  // and has to be clicked now, and not on the button of the banner. In a narrow window the full panel leaves no room for that button, so it stays at the top.
  function makeWay() {
    const banner = doc.querySelector('[data-fw-consent-banner]');
    const now = banner && banner.shadowRoot;
    if (now !== watched) {
      watched = now;
      observer.disconnect();
      if (now) {
        observer.observe(now, { childList: true }); // the banner opens or closes
      }
    }
    const button = find('.o');
    const isFree = !find('.w') && (body.hidden || win.innerWidth >= NARROW);
    host.classList.toggle('low', isFree || !!find('.w.top'));
    host.classList.toggle('left', isRight(isFree ? button : find('.w .d')));
    host.classList.remove('up');
    host.classList.toggle('up', isFree && !!button && touches(button));
  }

  addStyles(root, STYLES, win, nonce);
  body.append(step, status, list, h('p', { class: 'm' }, texts.blockers));
  root.append(h('div', { class: 'd' }, h('div', { class: 'h' }, title, fold), body, foot));
  const small = memory.isSmall();
  let shownStep = '';
  resize(small === null ? win.innerWidth < NARROW : small);

  return {
    makeWay,
    isAsking: () => !!find('.w'),
    // text: what to do next; connection: where the result stands as well
    show({ findings, pages, hosts, names }, { text, canAccept, connection }) {
      if (shownStep !== text + canAccept) {
        shownStep = text + canAccept;
        const isInside = step.contains(root.activeElement);
        step.replaceChildren(...(text ? [h('p', { class: 's', tabindex: '-1' }, texts[text], canAccept && h('button', { type: 'button', click: accept }, texts.accept))] : []));
        if (isInside && step.firstChild) {
          step.firstChild.focus(); // the button that was clicked is gone
        }
      }
      const now = JSON.stringify([findings, pages, hosts, names, connection]);
      if (now !== shown) {
        shown = now;
        found = findings.length;
        resize(body.hidden);
        status.textContent = fill(texts.pages, pages) + ' ' + (found ? fill(texts.found, found) : texts.nothing);
        const notes = [[texts.hosts, hosts], [texts.names, names]].filter(([, items]) => items.length);
        const isOpen = !!list.querySelector('details[open]');
        list.replaceChildren(...[
          findings.length > 0 && h('ul', null, ...sort(findings).map((f) => h('li', null, describe(texts, f)))),
          notes.length > 0 && h('details', { open: isOpen }, h('summary', null, texts.unjudged), ...notes.map(([label, items]) => h('p', { class: 'm' }, label + ' ' + items.join(', ')))),
          h('p', { class: 'm' }, texts[connection]),
        ].filter(Boolean));
      }
      if (!host.isConnected) {
        doc.documentElement.append(host); // some pages replace their body
      }
    },
    remove() {
      observer.disconnect();
      host.remove();
    },
  };
}
