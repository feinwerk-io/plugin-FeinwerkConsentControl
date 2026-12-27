// Small helpers to build nodes. Text only ever becomes text: no markup is parsed anywhere.

export function safeHref(value) {
  return typeof value === 'string' && /^(https:\/\/[^/]|\/(?!\/))/i.test(value) ? value : '';
}

// openSettings: what a link to #fw-consent does. The page's own listener never sees a click inside the banner's shadow tree.
export function createBuilder(doc, openSettings) {
  function h(tag, attributes, ...children) {
    const el = doc.createElement(tag);
    Object.keys(attributes || {}).forEach((name) => {
      const value = attributes[name];
      if (typeof value === 'function') {
        el.addEventListener(name, value);
      } else if (value === true) {
        el.setAttribute(name, '');
      } else if (value !== false && value !== undefined && value !== null && value !== '') {
        el.setAttribute(name, value);
      }
    });
    el.append(...children.filter((c) => c !== null && c !== undefined && c !== false && c !== ''));
    return el;
  }

  function link(href, ...children) {
    if (href === '#fw-consent' && openSettings) {
      return h('a', { href, click: (e) => {
        e.preventDefault();
        openSettings();
      } }, ...children);
    }
    const safe = safeHref(href);
    const foreign = /^https:/i.test(safe);
    return safe ? h('a', { href: safe, target: foreign && '_blank', rel: foreign && 'noopener noreferrer' }, ...children) : h('span', null, ...children);
  }

  // Formatted text arrives as a tree: "text", ["b", [...]], ["i", [...]], ["p", [...]], ["ul", [...]], ["li", [...]], ["br"], ["a", href, [...]]
  function rich(nodes) {
    return (Array.isArray(nodes) ? nodes : [nodes]).map((node) => {
      if (!Array.isArray(node)) {
        return doc.createTextNode(node === undefined || node === null ? '' : String(node));
      }
      if (node[0] === 'a') {
        return link(node[1], ...rich(node[2] || []));
      }
      const tag = { b: 'strong', i: 'em', p: 'p', ul: 'ul', li: 'li', br: 'br' }[node[0]];
      return tag ? h(tag, null, ...rich(node[1] || [])) : h('span', null, ...rich(Array.isArray(node[1]) ? node[1] : []));
    });
  }

  return { h, link, rich };
}
