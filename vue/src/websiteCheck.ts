/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { reactive } from 'vue';

/** the most important first; "missing" and "blocked" come from the editor itself */
const ORDER = [
  'missing', 'other', 'code', 'twice', 'body', 'google', 'early', 'unlisted', 'mark', 'target',
  'tool', 'policy', 'blocked',
];
const KINDS = ORDER.filter((kind) => kind !== 'missing' && kind !== 'blocked');
const PREFIX = 'fw-check-';
/** how long a page may take until its banner answers (ms) */
const PATIENCE = 15000;
/** who stays this long on a page has seen it; less can be a page that leads on to another (ms) */
const SEEN = 3000;
const MAX_PAGES = 200;
const MAX_ENTRIES = 40;
const MAX_TEXT = 200;
const MAX_DETAILS = 10;

export interface Finding {
  kind: string;
  /** of a service in the banner, a template, or what the finding is about */
  id: string;
  name: string;
  details: string[];
}

export interface FindingWithPages extends Finding {
  pages: string[];
}

export interface PageReport {
  url: string;
  /** not from the page itself: it has not answered, or could not be looked at */
  isNote?: boolean;
  findings: Finding[];
  hosts: string[];
  names: string[];
}

export interface CheckState {
  phase: 'idle' | 'waiting' | 'running' | 'done';
  /** where the check was started */
  address: string;
  pages: PageReport[];
  expired: boolean;
  /** the browser does not let Matomo open a tab */
  blocked: boolean;
}

interface Started {
  mark: string;
  validSeconds: number;
}

const text = (value: unknown): string => (typeof value === 'string' ? value.slice(0, MAX_TEXT) : '');
const texts = (value: unknown): string[] => (Array.isArray(value) ? value : [])
  .slice(0, MAX_ENTRIES).map(text).filter(Boolean);

/**
 * What comes from the website is strangers' text: only what is known here gets in, and it is never
 * more than text.
 */
export function readPage(data: unknown): PageReport | null {
  const page = (data || {}) as Record<string, unknown>;
  const url = text(page.url);
  if (!/^https?:\/\//.test(url)) {
    return null;
  }
  const findings = (Array.isArray(page.findings) ? page.findings : []).slice(0, MAX_ENTRIES)
    .filter((f) => f && KINDS.indexOf(f.kind) >= 0)
    .map((f) => ({
      kind: f.kind as string, id: text(f.id), name: text(f.name), details: texts(f.details),
    }));
  return {
    url, findings, hosts: texts(page.hosts), names: texts(page.names),
  };
}

const merge = (list: string[], more: string[]) => list
  .concat(more.filter((item) => list.indexOf(item) < 0));

/** Every finding once, with the pages it was found on; the most important first. */
export function findingsOf(pages: PageReport[]): FindingWithPages[] {
  const all = new Map<string, FindingWithPages>();
  pages.forEach((page) => page.findings.forEach((finding) => {
    const key = `${finding.kind} ${finding.id}`;
    const known = all.get(key) || { ...finding, pages: [] };
    all.set(key, {
      ...known,
      details: merge(known.details, finding.details).slice(0, MAX_DETAILS),
      pages: known.pages.concat(page.url),
    });
  }));
  return Array.from(all.values())
    .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
}

/** How many pages the script has looked at: not those without an answer. */
export const countOf = (pages: PageReport[]): number => pages
  .filter((page) => !page.isNote).length;

export const listOf = (pages: PageReport[], name: 'hosts' | 'names'): string[] => pages
  .reduce((list, page) => merge(list, page[name]), [] as string[]);

/** A complete address of a page; empty when it is none. */
export function pageAddress(value: string): string {
  try {
    const url = new URL(value.trim());
    return /^https?:$/.test(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

/** The same for what somebody has typed: www.shop.example is enough. */
export function typedAddress(value: string): string {
  const address = value.trim();
  if (/^localhost(:\d+)?([/?#]|$)/i.test(address)) {
    return pageAddress(`http://${address}`);
  }
  const isHost = /^[^\s/:?#@]+\.[^\s/:?#@]+(:\d+)?([/?#]|$)/.test(address);
  return pageAddress(isHost ? `https://${address}` : address);
}

const plain = (url: string) => url.replace(/[?#].*$/, '').slice(0, MAX_TEXT);
const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/**
 * Opens the website and listens to the script that checks it there. The tab itself never goes into
 * the state: Vue would try to read a page of another website.
 */
export class WebsiteCheck {
  readonly state: CheckState = reactive({
    phase: 'idle', address: '', pages: [], expired: false, blocked: false,
  });

  private tab: Window | null = null;

  private mark = '';

  /** the page that has to answer next, as far as it is known, and since when */
  private expected = '';

  private since = 0;

  /** how long the slowest page of this website needed until its banner answered (ms) */
  private slowest = 0;

  private patience = 0;

  private expiry = 0;

  private watch = 0;

  private readonly onMessage = (event: MessageEvent) => this.hear(event);

  /**
   * A website that was opened from here can lead this page somewhere else, unseen, as long as its
   * tab is open. So the browser asks before, also when the check itself is over.
   */
  private readonly onLeave = (event: BeforeUnloadEvent) => {
    event.preventDefault();
    event.returnValue = ''; // eslint-disable-line no-param-reassign
  };

  /** Has to be called right at the click, else the browser opens no tab. */
  async start(address: string, prepare: () => Promise<Started>): Promise<void> {
    this.end();
    const { state } = this;
    this.tab = window.open('about:blank', '_blank');
    state.blocked = !this.tab;
    if (!this.tab) {
      return;
    }
    const { tab } = this;
    state.address = address;
    state.pages = [];
    state.expired = false;
    state.phase = 'waiting';
    this.slowest = 0;
    window.addEventListener('beforeunload', this.onLeave);
    this.watch = window.setInterval(() => {
      if (tab.closed) {
        this.stop();
        this.release();
      }
    }, 1000);
    try {
      const { mark, validSeconds } = await prepare();
      if (this.tab !== tab) {
        return; // ended or started again meanwhile
      }
      this.mark = mark;
      window.addEventListener('message', this.onMessage);
      this.expiry = window.setTimeout(() => {
        state.expired = true;
        this.stop();
      }, validSeconds * 1000);
      const url = new URL(address);
      url.hash = mark;
      tab.name = mark; // stays when the website leads to another address
      tab.location.replace(url.href);
      this.wait(address);
    } catch (e) {
      if (this.tab === tab) {
        this.end();
        state.phase = 'idle';
      }
      throw e;
    }
  }

  /** Closes the tab as well. */
  end(): void {
    const { tab } = this;
    this.stop();
    if (tab) {
      tab.close();
    }
    this.release();
  }

  /** The tab is gone. */
  private release(): void {
    window.clearInterval(this.watch);
    window.removeEventListener('beforeunload', this.onLeave);
    this.tab = null;
  }

  /** From now on nothing counts any more; the tab can still be open. */
  private stop(): void {
    window.clearTimeout(this.patience);
    window.clearTimeout(this.expiry);
    window.removeEventListener('message', this.onMessage);
    if (this.state.phase !== 'idle') {
      this.state.phase = 'done';
    }
  }

  /** A page that is known by its address has to answer soon, else its banner is missing. */
  private wait(address: string): void {
    this.expected = address;
    this.since = Date.now();
    window.clearTimeout(this.patience);
    if (address) {
      this.patience = window.setTimeout(() => {
        this.state.phase = 'running';
        this.note('missing', address);
      }, PATIENCE);
    }
  }

  private arrive(): void {
    this.state.phase = 'running';
    this.expected = '';
    window.clearTimeout(this.patience);
  }

  /**
   * Another page answers than the one that had to. Somebody has gone on from that one, then it has
   * no banner; or it has led on to this one by itself, then nothing is wrong with it.
   */
  private judge(from: string, started: number): void {
    const { expected, since, state } = this;
    this.slowest = Math.max(this.slowest, Math.min(Date.now() - started, PATIENCE));
    if (!expected) {
      return;
    }
    if (from === plain(expected)) {
      // its banner may only have been slower than the click
      if (started - since > SEEN + this.slowest) {
        this.note('missing', expected);
      }
    } else if (!countOf(state.pages) || started - since < PATIENCE) {
      state.pages = state.pages.filter((page) => !page.isNote || page.url !== plain(expected));
    }
  }

  private note(kind: string, address: string): void {
    const url = plain(address);
    const finding = {
      kind, id: '', name: '', details: [url],
    };
    this.keep({
      url, isNote: true, findings: [finding], hosts: [], names: [],
    });
  }

  /** The newest answer of a page counts, and takes back what was noted about it before. */
  private keep(page: PageReport): void {
    const { state } = this;
    const isPage = /\/\/[^/]+\//.test(page.url); // else nobody knows which page it was
    state.pages = state.pages.filter((known) => page.isNote || !known.isNote || !isPage
      || known.url !== page.url);
    const at = state.pages.findIndex((known) => known.url === page.url
      && !known.isNote === !page.isNote);
    if (at >= 0) {
      state.pages.splice(at, 1, page);
    } else if (state.pages.length < MAX_PAGES) {
      state.pages.push(page);
    }
  }

  private hear(event: MessageEvent): void {
    const data = (event.data || {}) as Record<string, unknown>;
    const isKnown = data.fwCheck === this.mark;
    // what a page sends while it is being left has lost its sender in some browsers
    if (!this.tab || (event.source !== this.tab && (event.source || !isKnown))) {
      return;
    }
    // the banner could not load the script that would know the sign
    if (data.fwCheck === PREFIX && data.type === 'blocked' && pageAddress(event.origin)) {
      const page = this.expected;
      this.arrive();
      this.note('blocked', page && new URL(page).origin === event.origin ? page : event.origin);
    } else if (isKnown && data.type === 'hello' && pageAddress(event.origin)) {
      this.judge(plain(text(data.from)), Number(data.started) || 0);
      this.arrive();
      this.tab.postMessage({ fwCheck: PREFIX, type: 'welcome' }, event.origin);
    } else if (isKnown && data.type === 'page') {
      const page = readPage(data.page);
      if (page) {
        this.keep(page);
      }
    } else if (isKnown && data.type === 'leave') {
      const next = pageAddress(text(data.next));
      const last = pageAddress(event.origin);
      // somebody who leaves the website does not find a banner of this Matomo there
      const isHere = next && last && (hostOf(next) === hostOf(last)
        || hostOf(next).endsWith(`.${hostOf(last)}`));
      this.wait(isHere ? next : '');
    } else if (isKnown && data.type === 'end') {
      this.end();
    }
  }
}
