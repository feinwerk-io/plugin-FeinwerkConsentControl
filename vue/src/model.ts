/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import {
  BannerSummary, Category, Config, Parted, Service, StorageEntry, TextTemplate,
} from './types';

export const HOOKS = ['active', 'beforeGrant', 'afterGrant', 'beforeRevoke', 'afterRevoke'];
export const COLORS = ['background', 'text', 'button', 'buttonText', 'link'];
export const GOOGLE_TYPES = [
  'ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage', 'functionality_storage',
  'personalization_storage', 'security_storage',
];

export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

/** A name no other banner has: "Shop", "Shop 2", "Shop 3". */
export function freeName(name: string, taken: string[]): string {
  let free = name;
  for (let i = 2; taken.indexOf(free) >= 0; i += 1) {
    free = `${name} ${i}`;
  }
  return free;
}

/** live, but the website has never reported a decision: the code is probably missing */
export function isSilent(banner: BannerSummary): boolean {
  const { liveVersion, recordsDecisions, quiet } = banner;
  return liveVersion > 0 && recordsDecisions && !quiet && !banner.lastDecisionDate;
}

const WEEK = 7 * 24 * 60 * 60 * 1000;

/** live, and in the week before the newest decision one came from a page with older code */
export function hasOldCode(banner: BannerSummary): boolean {
  const { liveVersion, lastDecisionDate: last, lastOldCodeDate: old } = banner;
  return liveVersion > 0 && !!old && Date.parse(last) - Date.parse(old) <= WEEK;
}

/** PHP sends an empty object as an empty list. */
function map<T>(value: T | unknown[]): T {
  return (Array.isArray(value) ? {} : value) as T;
}

export function fromServer(config: Config): Config {
  const result = clone(config);
  result.code = map(result.code);
  result.google.map = map(result.google.map);
  result.categories.forEach((c) => { c.code = map(c.code); });
  result.services.forEach((s) => { s.code = map(s.code); });
  return result;
}

export function languagesOf(config: Config): string[] {
  const all = Object.keys(config.texts);
  const others = all.filter((l) => l !== config.defaultLanguage);
  return [config.defaultLanguage, ...others];
}

/** The language of the banner that suits a user best: their own, or another kind of it. */
export function languageFor(config: Config, language: string): string {
  const main = (code: string) => code.toLowerCase().split('-')[0];
  const all = languagesOf(config);
  return all.find((l) => l === language)
    || all.find((l) => main(l) === main(language)) || config.defaultLanguage;
}

export function serviceName(service: Service, language: string): string {
  return (service.texts[language] && service.texts[language].name) || service.id;
}

export function categoryName(category: Category, language: string): string {
  return (category.texts[language] && category.texts[language].title) || category.id;
}

/** Names of services and categories for the ids of a record; an id that is gone stays an id. */
export function namesOf(ids: string, config: Config): string {
  const names = new Map<string, string>();
  config.categories.forEach((c) => names.set(c.id, categoryName(c, config.defaultLanguage)));
  config.services.forEach((s) => names.set(s.id, serviceName(s, config.defaultLanguage)));
  return ids.split(',').map((id) => names.get(id) || id).join(', ');
}

/** The categories of the templates: a service with such an id would keep its category out. */
const KNOWN_CATEGORIES = ['necessary', 'statistics', 'marketing', 'media'];

/** An id for scripts and tags: a-z, digits, - and _, starts with a letter, not in use yet. */
export function newId(name: string, config: Config, fallback: 'service' | 'category'): string {
  const used = config.categories.map((c) => c.id).concat(config.services.map((s) => s.id))
    .concat(fallback === 'service' ? KNOWN_CATEGORIES : []);
  const base = name.toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^[^a-z]+|-+$/g, '')
    .slice(0, 26)
    .replace(/-+$/, '');
  const start = base && base !== 'constructor' ? base : fallback;
  let id = start;
  for (let n = 2; used.indexOf(id) >= 0; n += 1) {
    id = `${start}-${n}`;
  }
  return id;
}

export function emptyServiceTexts(): Record<string, string> {
  return {
    name: '', purpose: '', retention: '', recipients: '', transfer: '', intro: '',
  };
}

export function emptyService(category: string, languages: string[]): Service {
  const texts: Service['texts'] = {};
  languages.forEach((l) => { texts[l] = emptyServiceTexts(); });
  return {
    id: '',
    category,
    template: '',
    provider: '',
    address: '',
    countries: [],
    privacyUrl: '',
    profiles: false,
    priority: 100,
    dependsOn: [],
    reloadOnRevoke: false,
    texts,
    storage: [],
    scripts: [],
    code: {},
  };
}

export function emptyCategory(languages: string[]): Category {
  const texts: Category['texts'] = {};
  languages.forEach((l) => { texts[l] = { title: '', description: '' }; });
  return {
    id: '', required: false, texts, code: {},
  };
}

export function emptyStorage(): StorageEntry {
  return {
    type: 'cookie', match: 'exact', name: '', domain: '', path: '', duration: '',
  };
}

/**
 * Gives everything that refers to an id the new one, or removes the reference when the id is gone
 * (to is empty). The mode of Matomo stays: without its service Matomo is locked for everybody until
 * somebody decides, it never starts to measure because a service was removed.
 */
export function moveReferences(config: Config, from: string, to: string): void {
  config.services.forEach((s) => {
    s.dependsOn = s.dependsOn.map((other) => (other === from ? to : other)).filter(Boolean);
    if (s.category === from && to) {
      s.category = to;
    }
  });
  Object.keys(config.google.map).forEach((type) => {
    if (config.google.map[type] !== from) {
      return;
    }
    if (to) {
      config.google.map[type] = to;
    } else {
      delete config.google.map[type]; // open again, unlike an empty one: that was chosen
    }
  });
  if (config.matomo.service === from) {
    config.matomo.service = to;
  }
}

export function removeService(config: Config, index: number): void {
  const [gone] = config.services.splice(index, 1);
  if (gone && !config.services.some((s) => s.id === gone.id)) {
    moveReferences(config, gone.id, '');
  }
}

export function isMatomo(service: Service): boolean {
  return service.id === 'matomo' || service.template.split(':')[0] === 'matomo';
}

/** Whether Matomo waits for a consent of the visitors; not when its service is always on. */
export function waitsForConsent({ matomo, services, categories }: Config): boolean {
  const service = services.find((s) => s.id === matomo.service);
  const category = service && categories.find((c) => c.id === service.category);
  return matomo.mode === 'consent' && !(category && category.required);
}

/** Adds a service; where Matomo is locked and waits for one, its own is the one. */
export function addService(config: Config, service: Service): void {
  config.services.push(service);
  if (config.matomo.mode === 'consent' && !config.matomo.service && isMatomo(service)) {
    config.matomo.service = service.id;
  }
}

/** A service or category with texts in exactly these languages; a missing one copies another. */
export function fitLanguages<T extends Service | Category>(entry: T, languages: string[]): T {
  const texts: Record<string, unknown> = {};
  const other = Object.values(entry.texts)[0] || {};
  languages.forEach((l) => { texts[l] = { ...(entry.texts[l] || other) }; });
  return { ...entry, texts };
}

/** The signals of Google that follow a category as soon as it is there. */
const GOOGLE_FOLLOWS: Record<string, string[]> = {
  statistics: ['analytics_storage'],
  marketing: ['ad_storage', 'ad_user_data', 'ad_personalization'],
};

/** The categories the text templates bring, with the texts of every language they were read for. */
export function categoriesOf(templates: Record<string, TextTemplate>): Category[] {
  const languages = Object.keys(templates);
  const first = templates[languages[0]];
  return Object.keys(first ? first.categories : {}).map((id) => {
    const category = { ...emptyCategory(languages), id, required: id === 'necessary' };
    languages.forEach((l) => { category.texts[l] = { ...templates[l].categories[id] }; });
    return category;
  });
}

/**
 * Adds a category; one of the known ones takes its usual place, in the order of the templates.
 * Gives the signals of Google that follow it from now on: only those nobody has decided about yet,
 * and none when the category is always on, that would be a consent nobody gave.
 */
export function addCategory(config: Config, category: Category, order: string[] = []): string[] {
  const place = order.indexOf(category.id);
  const next = place < 0 ? -1
    : config.categories.findIndex((c) => order.indexOf(c.id) > place);
  config.categories.splice(next < 0 ? config.categories.length : next, 0, category);
  const open = category.required ? [] : (GOOGLE_FOLLOWS[category.id] || [])
    .filter((type) => config.google.map[type] === undefined);
  open.forEach((type) => { config.google.map[type] = category.id; });
  return open;
}

/** The rule an id breaks ('id': its form, 'unique': in use), empty when it is fine. */
export function idRule(
  id: string,
  config: Config,
  part: 'services' | 'categories',
  index: number,
): string {
  if (!/^[a-z][a-z0-9_-]{0,31}$/.test(id) || id === 'constructor') {
    return 'id';
  }
  const taken = (part === 'services' && KNOWN_CATEGORIES.indexOf(id) >= 0)
    || (['services', 'categories'] as const)
      .some((p) => config[p].some((entry, i) => entry.id === id && !(p === part && i === index)));
  return taken ? 'unique' : '';
}

/** Matomo's switch needs the service that stands for Matomo; without one the admin chooses. */
export function fitMatomo(config: Config): void {
  const { matomo, services } = config;
  if (matomo.mode === 'off') {
    matomo.service = '';
  } else if (!matomo.service) {
    const own = services.find(isMatomo);
    matomo.service = own ? own.id : '';
  }
}

/** Takes these texts from the templates where the banner has none; what somebody wrote stays. */
export function fillTexts(
  config: Config,
  names: string[],
  templates: Record<string, TextTemplate>,
): void {
  Object.keys(config.texts).filter((l) => templates[l]).forEach((l) => {
    names.filter((name) => !(config.texts[l][name] || '').trim()).forEach((name) => {
      config.texts[l][name] = templates[l].texts[name] || '';
    });
  });
}

/** Only a category without services can go. */
export function removeCategory(config: Config, id: string): boolean {
  if (config.services.some((s) => s.category === id)) {
    return false;
  }
  config.categories = config.categories.filter((c) => c.id !== id);
  moveReferences(config, id, '');
  return true;
}

/**
 * Matomo measures without cookies for good: nobody is asked about it any more, so its service
 * leaves the banner, and its category when nothing else is in it. Gives what left, or null.
 */
export function stopAsking(config: Config): Parted | null {
  const { matomo, services } = config;
  const chosen = services.findIndex((s) => s.id === matomo.service);
  const at = chosen < 0 ? services.findIndex(isMatomo) : chosen;
  const service = services[at];
  const categoryAt = service ? config.categories.findIndex((c) => c.id === service.category) : -1;
  const category = config.categories[categoryAt];
  config.matomo = { mode: 'cookieless', service: '' };
  if (!category || category.required) {
    return null;
  }
  const signals = { ...config.google.map };
  const dependents = services.filter((s) => s.dependsOn.indexOf(service.id) >= 0)
    .map((s) => ({ id: s.id, before: s.dependsOn }));
  removeService(config, at);
  const isCategoryGone = removeCategory(config, category.id);
  return {
    matomo, service, at, dependents, category: clone(category), categoryAt, isCategoryGone, signals,
  };
}

/** Whether its service is still away; somebody may have added it again by hand. */
export function isStillGone(config: Config, { service }: Parted): boolean {
  return !config.services.some((s) => s.id === service.id);
}

/** Not into a category that is always on by now: Matomo would no longer wait for anybody there. */
export function canAskAgain(config: Config, { service }: Parted): boolean {
  const { category } = config.services.find((s) => s.id === service.id) || service;
  return !config.categories.some((c) => c.id === category && c.required);
}

/** What comes back speaks the languages of today; a new one is open, and the hints say so. */
function inLanguages<T extends Service | Category>(entry: T, languages: string[]): T {
  const known = Object.keys(entry.texts);
  if (known.length === languages.length && languages.every((l) => known.indexOf(l) >= 0)) {
    return entry;
  }
  const texts: Record<string, Record<string, string>> = {};
  languages.forEach((l) => {
    const empty: Record<string, string> = {};
    Object.keys(entry.texts[known[0]]).forEach((name) => { empty[name] = ''; });
    texts[l] = entry.texts[l] || empty;
  });
  return { ...entry, texts };
}

/** Puts back what left with stopAsking(); what was changed since then stays. */
export function askAgain(config: Config, parted: Parted): void {
  if (!canAskAgain(config, parted)) {
    return;
  }
  const { service, category, signals } = parted;
  const languages = languagesOf(config);
  const has = (id: string) => config.services.some((s) => s.id === id);
  const isBack = !has(service.id) && !config.categories.some((c) => c.id === category.id);
  if (isBack) {
    config.categories.splice(parted.categoryAt, 0, inLanguages(category, languages));
  }
  if (!has(service.id)) {
    const dependsOn = service.dependsOn.filter(has);
    config.services.splice(parted.at, 0, { ...inLanguages(service, languages), dependsOn });
    parted.dependents.forEach(({ id, before }) => {
      const other = config.services.find((s) => s.id === id);
      if (other) {
        const others = other.dependsOn.filter((d) => before.indexOf(d) < 0);
        const kept = before.filter((d) => d === service.id || other.dependsOn.indexOf(d) >= 0);
        other.dependsOn = kept.concat(others);
      }
    });
  }
  // in their old order, or the banner would count as changed
  const old: Record<string, string> = {};
  Object.keys(signals).forEach((type) => {
    if (config.google.map[type] !== undefined) {
      old[type] = config.google.map[type];
    } else if (signals[type] === service.id || (isBack && signals[type] === category.id)) {
      old[type] = signals[type];
    }
  });
  config.google.map = { ...old, ...config.google.map };
  config.matomo = { ...parted.matomo };
}

/**
 * Adds a language: the texts of the banner and the known categories from the template, the texts of
 * the services from their templates, everything else as a copy of the default to translate.
 */
export function addLanguage(
  config: Config,
  language: string,
  template: TextTemplate,
  serviceTemplates: Service[],
): void {
  const from = config.defaultLanguage;
  const links = ['privacyUrl', 'imprintUrl'];
  config.texts[language] = { ...template.texts };
  links.forEach((name) => { config.texts[language][name] = config.texts[from][name]; });
  config.introCovers[language] = [];
  config.categories.forEach((c) => {
    c.texts[language] = clone(template.categories[c.id] || c.texts[from]);
  });
  config.services.forEach((s) => {
    const known = s.template && serviceTemplates
      .find((t) => t.template.split(':')[0] === s.template.split(':')[0]);
    s.texts[language] = clone((known && known.texts[language]) || s.texts[from]);
  });
}

export function removeLanguage(config: Config, language: string): void {
  if (language === config.defaultLanguage) {
    return;
  }
  delete config.texts[language];
  delete config.introCovers[language];
  config.categories.forEach((c) => { delete c.texts[language]; });
  config.services.forEach((s) => { delete s.texts[language]; });
}

/** Whether a field with this path is the place of a problem, itself or something inside it. */
export function covers(field: string, path: string): boolean {
  return field !== '' && (path === field || path.indexOf(`${field}.`) === 0);
}

/**
 * Whether the owner says that the introduction already has the note with this path: then its hint
 * goes at once, not only with the server's next answer.
 */
export function isCovered(config: Config, path: string): boolean {
  const [root, language, name] = path.split('.');
  return root === 'texts' && (config.introCovers[language] || []).indexOf(name) >= 0;
}

/** An address the banner may link to; the same rule as on the server, which has the last word. */
export function isLink(address: string): boolean {
  return /^(https:\/\/[^/\s\\]|\/(?![/\\]))[^\s\\]*$/i.test(address);
}

/** The tab of the editor and what to open there for a path such as services.2.texts.de.purpose. */
export function placeOf(path: string): { tab: string; index: number; language: string } {
  const parts = path.split('.');
  const at = parts.indexOf('texts');
  const place = {
    tab: 'settings',
    index: /^\d+$/.test(parts[1] || '') ? Number(parts[1]) : -1,
    language: at >= 0 ? (parts[at + 1] || '') : '',
  };
  if (['texts', 'design', 'regions'].indexOf(parts[0]) >= 0) {
    [place.tab] = parts;
  } else if (parts[0] === 'matomo' || covers('behaviour.gpc', path)) {
    place.tab = 'regions';
  } else if (parts[0] === 'operator') {
    place.tab = 'texts';
  } else if (parts[0] === 'services' || parts[0] === 'categories') {
    place.tab = 'services';
  }
  return place;
}

/** A cell for a spreadsheet: no formula, quotes doubled. */
export function csvCell(value: string | number): string {
  const text = String(value);
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
}

export function csv(rows: (string | number)[][]): string {
  return rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
}
