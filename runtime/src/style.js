const COLORS = { background: '#ffffff', text: '#1f2328', button: '#1f4e79', buttonText: '#ffffff', link: '#1f4e79' };

// Colours come from the configuration, but only as plain hex values.
function variables(colors) {
  return Object.keys(COLORS).map((name) => '--' + name + ':' + (/^#[0-9a-f]{6}$/i.test((colors || {})[name]) ? colors[name] : COLORS[name]) + '!important;').join('');
}

const number = (value, min, max, fallback) => (value >= min && value <= max ? +value : fallback);

export function css(design) {
  const light = variables(design.light);
  const dark = variables(design.dark) + 'color-scheme:dark!important;';
  const mode = design.colorMode === 'dark' ? ':host{' + dark + '}'
    : ':host{' + light + 'color-scheme:light!important;}' + (design.colorMode === 'auto' ? '@media (prefers-color-scheme:dark){:host{' + dark + '}}' : '');
  // !important: otherwise the page's rules for div or * count more than these. One with a transform moves the banner out of sight, one
  // like div:empty{display:none} hides it.
  // The --fwcc properties hold the place of a placeholder, see place() in banner.js: rules of the page do not know them.
  return ':host{all:initial!important;display:var(--fwcc-display,block)!important;position:var(--fwcc-position,static)!important;inset:var(--fwcc-inset,auto)!important;float:var(--fwcc-float,none)!important;'
    + 'margin:var(--fwcc-margin,0)!important;vertical-align:var(--fwcc-align,baseline)!important;overflow:var(--fwcc-overflow,visible)!important;width:var(--fwcc-width,auto)!important;height:var(--fwcc-height,auto)!important;min-height:var(--fwcc-min,0)!important;min-width:var(--fwcc-least,auto)!important;max-width:var(--fwcc-max,none)!important;}' + mode
    + ':host{--radius:' + number(design.radius, 0, 32, 8) + 'px!important;--line:color-mix(in srgb,var(--text) 22%,transparent)!important;--soft:color-mix(in srgb,var(--text) 6%,transparent)!important;'
    + 'font:' + number(design.fontSize, 12, 22, 16) + 'px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif!important;color:var(--text)!important;}'
    + BASE;
}

const BASE = `
:host::backdrop{display:none!important}
*{box-sizing:border-box}
h2,h3,p,ul,dl,dd{margin:0}
.w{position:fixed;inset:0;z-index:2147483647;display:flex;pointer-events:none;padding:16px;font-size:1em}
.w.modal{pointer-events:auto;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;overflow:hidden;background:none;color:inherit;outline:0}
.w::backdrop{display:none}
.new>*{animation:come .2s}
.new .d{will-change:opacity}
@keyframes come{from{opacity:0}}
.backdrop{position:absolute;inset:0;background:rgba(0,0,0,.5);touch-action:pinch-zoom}
.d{position:relative;pointer-events:auto;display:flex;flex-direction:column;max-height:100%;background:var(--background);color:var(--text);border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 8px 32px rgba(0,0,0,.24);outline:0;text-align:start;overflow-wrap:anywhere}
.w.box{align-items:flex-end;justify-content:flex-end}
.w.box.left{justify-content:flex-start}
.w.box .d{width:min(27em,100%)}
.w.bar{align-items:flex-end;padding:0}
.w.bar.top{align-items:flex-start}
.w.bar .d{width:100%;border-radius:0;border-width:1px 0}
.w.dialog,.w.settings{align-items:center;justify-content:center}
.w.dialog .d{width:min(36em,100%)}
.w.settings .d{width:min(44em,100%)}
.h{display:flex;align-items:flex-start;gap:.75em;padding:1.25em 1.25em .5em}
.c{padding:0 1.25em .5em;background:linear-gradient(var(--background),var(--background)) bottom/100% 3px no-repeat local,linear-gradient(var(--line),var(--line)) 0 calc(100% - 1px)/100% 1px no-repeat;overflow:auto;overscroll-behavior:contain;min-height:0;flex:0 1 auto}
.f{padding:.75em 1.25em 1.25em;display:grid;gap:.625em;grid-template-columns:repeat(auto-fit,minmax(min(100%,max(8.5em,34%)),1fr))}
.w.settings .f{border-top:1px solid var(--line);grid-template-columns:1fr 1fr 1fr;padding-top:1em}
.w.settings .c{background:none}
.f .s{grid-column:1/-1}
h2{font-size:1.25em;line-height:1.3;font-weight:650;flex:1}
h3{font-size:1em;font-weight:650}
.t>*+*{margin-top:.5em}
ul{padding-inline-start:1.25em}
a,button.q{color:var(--link);text-decoration:underline;text-underline-offset:.15em}
.l{display:flex;flex-wrap:wrap;gap:.25em 1.25em;margin-top:.75em;font-size:.875em}
.l>*{display:inline-flex;align-items:center;min-height:24px}
.d>.l{flex:none;margin:0;padding:.5em 1.4286em 0}
button{font:inherit;color:inherit;background:none;border:0;margin:0;cursor:pointer}
.q{padding:0}
.b,.s{min-height:2.75em;padding:.5em .75em;border-radius:calc(var(--radius) * .75);font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.b{background:var(--button);color:var(--buttonText);border:1px solid var(--button)}
.s{border:1px solid var(--line)}
.b:hover{filter:brightness(1.12)}
.s:hover{background:var(--soft)}
a:focus-visible,button:focus-visible,summary:focus-visible,input:focus-visible+.k{outline:3px solid var(--link);outline-offset:2px}
.o:focus-visible{outline-offset:-6px}
.x{flex:none;width:2.75em;height:2.75em;margin:-.625em;border-radius:50%;display:grid;place-items:center}
.x:hover{background:var(--soft)}
svg{width:1.25em;height:1.25em;display:block}
.g{border:1px solid var(--line);border-radius:calc(var(--radius) * .75);margin-top:.75em;padding:.875em 1em}
.r{display:flex;align-items:center;justify-content:space-between;gap:1em}
.m{opacity:.8;font-size:.875em}
.r .m{flex:none;max-width:50%}
.g>.t{margin-top:.25em}
details{margin-top:.625em}
summary{cursor:pointer;width:fit-content;min-height:24px;font-size:.9375em;padding:.25em 0;border-radius:4px}
.v{border-top:1px solid var(--line);padding:.75em 0}
.v:last-child{padding-bottom:0}
.v h4{margin:0;font-size:.9375em;font-weight:600}
dl{display:grid;grid-template-columns:minmax(7em,auto) 1fr;gap:.25em 1em;font-size:.875em;margin-top:.375em}
dt{opacity:.8}
.i{font-size:.875em;margin-top:.375em}
label{position:relative;display:inline-flex;flex:none;cursor:pointer}
input{position:absolute;z-index:1;opacity:0;inset:-.375em;width:calc(100% + .75em);height:calc(100% + .75em);margin:0;cursor:pointer}
.k{width:2.75em;height:1.5em;border-radius:1em;background:none;border:2px solid var(--text);position:relative;transition:background .15s}
.k::after{content:"";position:absolute;top:50%;inset-inline-start:.1875em;width:.875em;height:.875em;margin-top:-.4375em;border-radius:50%;background:var(--text);transition:inset-inline-start .15s}
input:checked+.k{background:var(--button);border-color:var(--button)}
input:checked+.k::after{inset-inline-start:1.375em;background:var(--buttonText)}
input:indeterminate+.k::after{inset-inline-start:.75em;border-radius:2px;height:.25em;margin-top:-.125em}
.n{margin-top:.75em;padding:.625em .75em;border-radius:calc(var(--radius) * .5);background:var(--soft);font-size:.9375em}
.id{margin-top:1em;font-size:.8125em;opacity:.8}
.o{position:fixed;z-index:2147483646;bottom:calc(16px + var(--up,0)*4em);inset-inline-start:16px;width:3em;height:3em;border-radius:50%;display:grid;place-items:center;background:var(--background);color:var(--text);border:1px solid var(--line);box-shadow:0 2px 10px rgba(0,0,0,.2)}
.o.right{inset-inline-start:auto;inset-inline-end:16px}
.o.e{display:flex;align-items:center;gap:.5em;width:auto;max-width:calc(100% - 32px);height:auto;min-height:3.25em;padding:.5em 1.125em .5em .875em;border-radius:1.625em;font-size:.875em;line-height:1.3;text-align:start;overflow-wrap:anywhere}
.e svg{flex:none}
.away{opacity:.1}
.p{display:flex;flex-direction:column;align-items:center;gap:.75em;text-align:center;width:100%;height:100%;min-height:inherit;overflow:auto;overflow-wrap:anywhere;padding:1.25em;background:var(--background);color:var(--text);border:1px solid var(--line);border-radius:var(--radius)}
.p>:first-child{margin-top:auto}
.p>:last-child{margin-bottom:auto}
.p.low{gap:.375em;padding:.625em .75em;font-size:.875em;line-height:1.35}
.p .f{padding:0;width:min(24em,100%)}
.p.low{scroll-padding-bottom:4em}
.low .f{position:sticky;bottom:-.625em;grid-template-columns:1fr 1fr;gap:.375em;padding:.25em 0;margin:-.25em 0;background:var(--background)}
.low .b{min-height:2.5em;padding:.25em .5em}
.p .l{margin-top:0;justify-content:center;text-align:center}
.compact .h{position:absolute;inset-block-start:0;inset-inline-end:0;padding:0}
.compact h2{position:absolute;inset-block-start:0;inset-inline-end:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.compact .c{padding:.625em 1.25em .125em;line-height:1.4}
.closes .h{padding:1em .875em}
.closes .c{min-height:3em;padding-inline-end:3.5em}
.w.compact .f{padding:.375em 1.25em 0;gap:.5em}
.compact .b{min-height:2.5em;padding:.375em .75em}
.w.compact .l{gap:.25em .875em;padding:.5em 1.25em .375em;font-size:1em}
.compact .l>*{font-size:max(.875em,12px)}
@media (max-width:560px){.w{padding:8px}.w.bar{padding:0}.w.settings .f{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(8.5em,34%)),1fr))}.w.settings .save{grid-column:1/-1}dl{grid-template-columns:1fr}dt{margin-top:.375em}}
@media (min-width:900px){.w.bar .d{display:grid;grid-template:auto minmax(0,1fr) auto/1fr 25em;column-gap:1em;padding:0 max(0px,calc((100% - 76em)/2))}.w.bar .d>.l{padding-bottom:.75em}.w.bar .f{grid-area:1/2/4/3;align-self:center;padding-top:1.25em}}
@media (min-width:900px){.w.compact .d{grid-template:minmax(0,1fr) auto auto minmax(0,1fr)/minmax(0,1fr) fit-content(min(30em,50%))}.w.compact .c{grid-area:1/1/5/2;align-self:center;max-height:100%;padding-block:.625em;padding-inline:1.25em .5em}.w.compact .f{grid-area:2/2;grid-template-columns:repeat(2,minmax(8.5em,1fr));padding-block:.5em 0;padding-inline:0 1.25em}.w.closes .d{padding-inline-end:max(2.5em,calc((100% - 76em)/2))}.w.compact .d>.l{grid-area:3/2;justify-content:center;padding-block:.5em .375em;padding-inline:0 1.25em}}
@media (max-height:480px){.w{padding:8px}.d{overflow:auto;overscroll-behavior:contain}.c{overflow:visible;flex:none}.h{padding-block:.75em .25em}.w.box .d{width:min(36em,100%)}.w.bar .d{grid-template-rows:auto auto auto}}
@media (max-height:480px) and (min-height:320px){.d{scroll-padding-bottom:5em}.f,.w.settings .f{position:sticky;bottom:0;padding-block:.5em;border-top:1px solid var(--line);background:var(--background)}}
@media (max-height:480px) and (min-width:900px){.w.bar .f{align-self:end;border-top:0}}
@media (max-height:480px) and (min-width:900px){.w.compact .d{grid-template-rows:minmax(0,1fr) auto auto minmax(0,1fr)}.w.compact .f{align-self:auto}}
@media (max-height:480px) and (min-height:320px){.w.compact .d{overflow:visible}.w.compact .c{overflow:auto;flex:0 1 auto}.w.compact .f{position:static;border-top:0}}
@media (max-height:480px) and (min-width:480px){.f,.w.settings .f{grid-template-columns:repeat(auto-fit,minmax(min(100%,8.5em),1fr))}.f .s,.w.settings .save{grid-column:auto}}
@media (prefers-reduced-motion:reduce){*,::after{transition:none!important}}
@media (forced-colors:active){.k,.b,.s,.o{border-color:ButtonText}.k::after{forced-color-adjust:none;background:ButtonText}input:checked+.k{background:Highlight}input:checked+.k::after{background:HighlightText}}
@media print{:host{display:none!important}}
`;

// A constructed sheet needs no permission under a strict Content Security Policy; the style element is for older browsers.
let shared = {}; // the banner and all placeholders have the same styles: the browser reads them once

export function addStyles(root, text, win, nonce) {
  try {
    if (shared.text !== text || shared.win !== win) {
      const sheet = new win.CSSStyleSheet();
      sheet.replaceSync(text);
      shared = { text, win, sheet };
    }
    root.adoptedStyleSheets = [shared.sheet];
  } catch (e) {
    const style = win.document.createElement('style');
    if (nonce) {
      style.nonce = nonce;
    }
    style.textContent = text;
    root.prepend(style);
  }
}
