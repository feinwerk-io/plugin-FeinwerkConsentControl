// What the check remembers while somebody walks through the website: in this tab only, until it ends.

const KEY = 'fw-check';
const SMALL = 'fw-check-small';
const COVERED = 'fw-check-covered';
const MAX_PAGES = 200;
const MAX_DETAILS = 10;

const merge = (list, more) => list.concat(more.filter((item) => list.indexOf(item) < 0));

// Every finding once, with all that was said about it.
function join(findings) {
  const all = new Map();
  findings.forEach((f) => {
    const key = f.kind + ' ' + f.id;
    const one = all.get(key);
    all.set(key, one ? { ...one, ...(f.pages && { pages: merge(one.pages, f.pages) }), details: merge(one.details, f.details).slice(0, MAX_DETAILS) } : f);
  });
  return [...all.values()];
}

export function createMemory(win) {
  const pages = new Map();

  const write = (key, value) => {
    try {
      win.sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // blocked or full: the next page then starts as the first one
    }
  };
  const read = (key) => {
    try {
      return JSON.parse(win.sessionStorage.getItem(key));
    } catch (e) {
      return null;
    }
  };

  const saved = read(KEY); // without storage the panel knows this page only
  (Array.isArray(saved) ? saved : []).filter((page) => page && page.findings).forEach((page) => pages.set(page.url, page));

  return {
    // A page that was opened again keeps what was found before.
    keep(url, result) {
      const former = pages.get(url);
      if (former || pages.size < MAX_PAGES) {
        pages.set(url, { url, findings: join((former ? former.findings : []).concat(result.findings)), hosts: merge(former ? former.hosts : [], result.hosts), names: merge(former ? former.names : [], result.names) });
      }
      write(KEY, [...pages.values()]);
      return pages.get(url);
    },
    // Every finding once, with its pages.
    all() {
      const findings = [].concat(...[...pages.values()].map((page) => page.findings.map((f) => ({ ...f, pages: [page.url] }))));
      const list = (name) => [...pages.values()].reduce((found, page) => merge(found, page[name]), []);
      return { pages: pages.size, findings: join(findings), hosts: list('hosts'), names: list('names') };
    },
    // Whether somebody has made the panel small; null as long as nobody has decided.
    isSmall: () => read(SMALL),
    setSmall: (small) => write(SMALL, small),
    // Templates that the banner has under another name.
    covered: () => read(COVERED) || {},
    setCovered: (covered) => write(COVERED, covered),
    forget() {
      pages.clear();
      try {
        [KEY, SMALL, COVERED].forEach((key) => win.sessionStorage.removeItem(key));
      } catch (e) {
        // there was none
      }
    },
  };
}
