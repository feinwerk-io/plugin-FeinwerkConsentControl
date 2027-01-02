// Recognises a service by the addresses a page loads. A pattern is a host (with all below it), then where needed the beginning of a path ("*": any one part of it) and the
// beginning of a parameter: "www.example.com/a/*/b.js?id=G-".

function one(pattern) {
  const [place, query] = pattern.split('?');
  const [host, ...path] = place.split('/');
  const [name, value] = (query || '').split('=');
  return (url) => (host === '*' || url.hostname === host || url.hostname.endsWith('.' + host))
    && path.every((part, i) => part === '*' ? !!url.parts[i] : url.parts[i] === part)
    && (!name || (url.searchParams.get(name) || '').indexOf(value || '') === 0);
}

export function addressMatcher(patterns) {
  const all = (patterns || []).map(one);
  return (url) => all.some((matches) => matches(url));
}

// null: nothing that comes from a server
export function parse(address, base) {
  try {
    const url = new URL(address, base);
    if (!/^https?:$/.test(url.protocol)) {
      return null;
    }
    url.parts = url.pathname.split('/').slice(1);
    return url;
  } catch (e) {
    return null;
  }
}

// What is shown of an address. Never what stands behind "?": it can hold something about the person who checks.
export const shorten = (url) => (url.hostname + url.pathname.replace(/\/$/, '')).slice(0, 120);

// Whether a host belongs to the website itself: the same one, or under the same domain.
export function isSameSite(host, other) {
  const parts = other.split('.');
  const isCode = /^[\d.]+$/.test(other) || parts.length < 3;
  const site = isCode ? other : parts.slice(parts[parts.length - 1].length === 2 && parts[parts.length - 2].length <= 3 ? -3 : -2).join('.');
  return host === site || host.endsWith('.' + site);
}
