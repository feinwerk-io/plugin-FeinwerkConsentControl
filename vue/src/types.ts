/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

export type Code = Record<string, string>;

export interface StorageEntry {
  type: string;
  match: string;
  name: string;
  domain: string;
  path: string;
  duration: string;
}

export interface Service {
  id: string;
  category: string;
  template: string;
  provider: string;
  address: string;
  countries: string[];
  privacyUrl: string;
  profiles: boolean;
  priority: number;
  dependsOn: string[];
  reloadOnRevoke: boolean;
  texts: Record<string, Record<string, string>>;
  storage: StorageEntry[];
  scripts: string[];
  code: Code;
}

export interface Category {
  id: string;
  required: boolean;
  texts: Record<string, { title: string; description: string }>;
  code: Code;
}

export type Colors = Record<string, string>;

export interface Design {
  layout: string;
  position: string;
  compact: boolean;
  colorMode: string;
  closeButton: boolean;
  reopen: string;
  reopenSide: string;
  radius: number;
  fontSize: number;
  light: Colors;
  dark: Colors;
}

export interface Config {
  schema: number;
  defaultLanguage: string;
  operator: string;
  behaviour: {
    storage: string;
    cookieDomain: string;
    acceptDays: number;
    rejectDays: number;
    gpc: string;
    callbackTimeout: number;
    /** visit | later | never */
    opens: string;
    /** what "later" waits for, whichever comes first; 0 and false: not for this */
    openSeconds: number;
    openScroll: number;
    openInteraction: boolean;
  };
  design: Design;
  google: {
    enabled: boolean;
    waitForUpdate: number;
    adsDataRedaction: boolean;
    urlPassthrough: boolean;
    map: Record<string, string>;
  };
  matomo: { mode: string; service: string };
  /** the exceptions for visitors from certain places */
  regions: string[];
  proof: { mode: string; retentionMonths: number };
  texts: Record<string, Record<string, string>>;
  /** by language: the notes the own introduction already has, so nobody has to be told of them */
  introCovers: Record<string, string[]>;
  categories: Category[];
  services: Service[];
  code: Code;
}

export interface Hint {
  code: string;
  level: 'stop' | 'warn';
  path: string;
  values: string[];
}

export interface FieldError {
  path: string;
  rule: string;
  allowed: string;
  /** numbers and words of the rule that stand in every language */
  values?: string[];
}

export interface Change {
  code: string;
  name: string;
}

export interface BannerSummary {
  idBanner: number;
  idSite: number;
  publicId: string;
  name: string;
  liveVersion: number;
  /** the last published version, also when it is offline now; 0: never published */
  lastVersion: number;
  publishedAt: string;
  publishedBy: string;
  hasChanges: boolean;
  draftRevision: number;
  updatedAt: string;
  updatedBy: string;
  fileUrl: string;
  /** where the websites load the banner from; empty: not published */
  matomoUrl: string;
  /** Matomo is opened under another address now: the next publishing brings it to the websites */
  newMatomoUrl: string;
  /** since this version the code for the website is as it is now */
  codeVersion: number;
  /** the live version records decisions */
  recordsDecisions: boolean;
  /** the live version never opens by itself */
  quiet: boolean;
  /** day of the newest decision, empty: none has arrived yet */
  lastDecisionDate: string;
  /** day of the newest decision from a page whose code is not the current one, empty: none */
  lastOldCodeDate: string;
}

export interface Banner extends BannerSummary {
  config: Config;
  hints: Hint[];
  changes: Change[];
  recommendAskAgain: boolean;
  /** publishing this draft changes the code for the website */
  replaceCode: boolean;
  mayEditCode: boolean;
  /** own code may be removed, also while it is switched off */
  mayRemoveCode: boolean;
  codeDelivered: boolean;
  /** after publishing or going offline: containers of the Tag Manager with the old state */
  failedContainers?: string[];
}

export interface Check {
  valid: boolean;
  errors: FieldError[];
  hints: Hint[];
  changes: Change[];
  recommendAskAgain: boolean;
  replaceCode: boolean;
  preview: Record<string, unknown> | null;
}

export interface Version {
  version: number;
  askRevision: number;
  askedAgain: boolean;
  publishedAt: string;
  publishedBy: string;
  confirmation: string;
  note: string;
  pluginVersion: string;
  live: boolean;
}

/** what a version shows to visitors, and how this text was made */
export interface VersionWording {
  website: string;
  websiteUrl: string;
  version: number;
  publishedAt: string;
  publishedBy: string;
  publishedWith: string;
  createdAt: string;
  createdWith: string;
  texts: { language: string; text: string }[];
}

export interface Decision {
  decision: number;
  time: string;
  version: number;
  kind: string;
  services: string;
  language: string;
  source: string;
  id: string;
}

export interface DecisionCount {
  date: string;
  version: number;
  all: number;
  selection: number;
  refused: number;
  /** those of the refusals that took back a consent */
  withdrawn: number;
  /** consents that have no row of their own, because a limit was reached */
  unlisted: number;
}

export interface EmbedCode {
  published: boolean;
  inline: string;
  script: string;
  fileUrl: string;
  publicId: string;
  sinceVersion: number;
}

/** mark: behind # in the address of the website; urls: of the website, the main one first */
export interface CheckStart {
  mark: string;
  validSeconds: number;
  urls: string[];
}

/** a sample for the privacy policy; notes: what to know before using it */
export interface PrivacySample {
  language: string;
  text: string;
  html: string;
  notes: string[];
}

export interface TextTemplate {
  version: number;
  texts: Record<string, string>;
  categories: Record<string, { title: string; description: string }>;
}

/** an exception for visitors from certain places, and the laws behind it */
export interface Region {
  id: string;
  /** the day when the list was compared with the laws */
  checked: string;
  places: { code: string; from: string; law: string; source: string }[];
}

export interface Regions {
  rules: Region[];
  matomo: {
    /** what Matomo can tell about the place of a visitor: 'region', 'country' or nothing */
    place: string;
    exempt: boolean;
    hybrid: boolean;
    hybridAvailable: boolean;
  };
}

/** a page of Matomo; without an address the user may not open it */
export interface MatomoPage {
  name: string;
  url: string;
}

/** something Matomo needs for an exception, or what follows from what it has */
export interface Need {
  state: 'ok' | 'missing' | 'note';
  texts: string[];
  /** where a superuser changes it */
  page?: MatomoPage;
  /** a note that also says: the exception has no effect */
  blocks?: boolean;
}

/** What left the banner because nobody is asked about Matomo any more, and what referred to it. */
export interface Parted {
  matomo: Config['matomo'];
  service: Service;
  at: number;
  dependents: { id: string; before: string[] }[];
  /** a copy: it may also go later, when what is left in it goes */
  category: Category;
  categoryAt: number;
  isCategoryGone: boolean;
  signals: Record<string, string>;
}

/** what the preview shows: the exception of a visitor and the view of the banner */
export interface Look {
  place: string;
  view: string;
}

/** what the form for a report has to know */
export interface ReportAbout {
  supportUrl: string;
  /** what goes along with a report by itself, by the name of the field */
  along: Record<string, string | null>;
  /** where the privacy policy speaks of reports */
  privacyUrl: string;
}

export interface FeedbackConfig extends ReportAbout {
  enabled: boolean;
  version: string;
}

export interface AppConfig {
  idSite: number;
  siteName: string;
  language: string;
  /** names of the languages by code, in the language of the user */
  languages: Record<string, string>;
  previewUrl: string;
  tagManager: boolean;
  /** where a superuser sets Matomo up for the exceptions */
  pages: Record<string, MatomoPage>;
  /** Matomo cannot tell where visitors are: no exception ever applies */
  lacksPlace: boolean;
  feedback: FeedbackConfig;
}

export type ReportTopic = 'text' | 'region' | 'service' | 'numbers' | 'fault' | 'other';
/** where the editor opens the form */
export type ReportPlace = 'texts' | 'regions' | 'services' | 'vote' | 'support';

/** a report while somebody writes it */
export interface Report {
  topic: ReportTopic;
  /** a ReportPlace, or report_ with the name of a report of another plugin */
  place: string;
  /** language, country or service, by topic: another topic leaves the others alone */
  details: Partial<Record<ReportTopic, string>>;
  message: string;
  email: string;
}

/** opens the form; provided by the page as fwccReport, null while reports are switched off */
export type OpenReport = (place: ReportPlace, topic: ReportTopic, detail?: string) => void;

/** what a field shows below itself */
export interface Issue {
  level: 'error' | 'stop' | 'warn';
  text: string;
  path: string;
}
