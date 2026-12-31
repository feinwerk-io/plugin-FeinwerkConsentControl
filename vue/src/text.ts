/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { translate } from 'CoreHome';
import {
  categoryName, hasOldCode, isSilent, serviceName,
} from './model';
import {
  BannerSummary, Change, Config, FieldError, Hint, Issue,
} from './types';

const PREFIX = 'FeinwerkConsentControl_';

/** rules of the server that somebody can break in the editor, each with a text of its own */
const RULES = [
  'circle', 'color', 'count', 'country', 'dependency', 'domain', 'duration', 'id', 'language',
  'length', 'link', 'markup', 'name', 'number', 'path', 'regex', 'target', 'text', 'unique', 'url',
];

/** names of the fields by path, without numbers and languages; a dot at the end: a family */
const LABELS: Record<string, string> = {
  operator: 'UiOperator',
  code: 'UiOwnCodeAll',
  'texts.': 'UiText_',
  'design.light.': 'UiColor_',
  'design.dark.': 'UiColor_',
  'design.radius': 'UiRadius',
  'design.fontSize': 'UiFontSize',
  'behaviour.acceptDays': 'UiBehaviour_acceptDays',
  'behaviour.rejectDays': 'UiBehaviour_rejectDays',
  'behaviour.cookieDomain': 'UiCookieDomain',
  'behaviour.callbackTimeout': 'UiCallbackTimeout',
  'behaviour.opens': 'UiOpens',
  'behaviour.openSeconds': 'UiOpenSecondsName',
  'behaviour.openScroll': 'UiOpenScrollName',
  'behaviour.openInteraction': 'UiOpenInteraction',
  'google.waitForUpdate': 'UiGoogleWait',
  'matomo.service': 'UiMatomoService',
  regions: 'UiTab_regions',
  'proof.retentionMonths': 'UiProofMonths',
  'categories.id': 'UiIdentifier',
  'categories.code': 'UiOwnCode',
  'categories.texts.title': 'UiCategoryTitle',
  'categories.texts.description': 'UiCategoryDescription',
  'services.id': 'UiIdentifier',
  'services.category': 'UiCategory',
  'services.provider': 'UiProvider',
  'services.address': 'UiAddress',
  'services.countries': 'UiCountries',
  'services.privacyUrl': 'UiServicePrivacyUrl',
  'services.storage': 'UiStorage',
  'services.scripts': 'UiScripts',
  'services.dependsOn': 'UiDependsOn',
  'services.priority': 'UiPriority',
  'services.code': 'UiOwnCode',
  'services.texts.name': 'UiServiceName',
  'services.texts.purpose': 'UiPurpose',
  'services.texts.': 'UiService_',
};

export function tr(key: string, ...values: (string | number)[]): string {
  return translate(PREFIX + key, values.map((value) => String(value)));
}

/** Matomo escapes the messages of its API for HTML; Vue escapes once more. */
export function plain(message: string): string {
  const { body } = new DOMParser().parseFromString(message, 'text/html');
  return (body && body.textContent) || message;
}

/** What Matomo itself says, in English only, when a request gets no answer it can read. */
const NO_ANSWER = [
  'Something went wrong', 'Request was possibly aborted', 'Session timed out',
  'Rate Limit was exceed',
];

export function errorText(error: unknown): string {
  const { message } = (error || {}) as { message?: string };
  return message && NO_ANSWER.indexOf(message) < 0 ? plain(message) : tr('UiFailed');
}

/** For a message with the link "Try again" beside it, which need not ask for the same. */
export function besideRetry(message: string): string {
  return message === tr('UiFailed') ? tr('UiFailedShort') : message;
}

/** The request may have reached the server all the same. */
export function isUnanswered(error: unknown): boolean {
  return errorText(error) === tr('UiFailed');
}

export function hintIssue(hint: Hint): Issue {
  // a missing text is named as its field in the editor is
  const name = hint.path.split('.').pop() || '';
  const values = hint.code === 'textMissing' ? [tr(`UiText_${name}`), ...hint.values] : hint.values;
  const text = tr(`Hint_${hint.code}`, ...values);
  return { level: hint.level, text, path: hint.path };
}

/** The hints for a list: one line where only the language differs, "... is missing (de, fr)". */
export function summary(hints: Hint[]): Issue[] {
  const groups = new Map<string, Hint>();
  hints.forEach((hint) => {
    const key = `${hint.code} ${hint.path.replace(/(^|\.)texts\.[^.]+/, '$1texts')}`;
    const known = groups.get(key);
    if (known) {
      // the language is the last value of every hint about a text
      known.values[known.values.length - 1] += `, ${hint.values[hint.values.length - 1]}`;
    } else {
      groups.set(key, { ...hint, values: hint.values.slice() });
    }
  });
  return Array.from(groups.values()).map(hintIssue);
}

/** The key of the name a field has in the editor, empty for a place without a field. */
export function fieldKey(path: string): string {
  const parts = path.replace(/(^|\.)texts\.[^.]+/, '$1texts').split('.').filter((p) => !/^\d+$/.test(p));
  for (let n = parts.length; n > 0; n -= 1) {
    const known = LABELS[parts.slice(0, n).join('.')];
    const family = LABELS[`${parts.slice(0, n - 1).join('.')}.`];
    if (known) {
      return known;
    }
    if (family) {
      return family + parts[n - 1];
    }
  }
  return '';
}

/** What is wrong with a value, in the language of the user; in a list with the entry in front. */
export function errorIssue(error: FieldError, config: Config): Issue {
  const [part, index, list, entry] = error.path.split('.');
  const rule = RULES.indexOf(error.rule) >= 0
    ? tr(`Rule_${error.rule}`, ...(error.values || [])) : error.allowed;
  const service = part === 'services' ? config.services[Number(index)] : undefined;
  let name = '';
  if (service && list === 'storage' && entry) {
    name = (service.storage[Number(entry)] || {}).name || '';
  } else if (service && (list === 'countries' || list === 'scripts') && entry) {
    name = service[list][Number(entry)] || '';
  }
  return { level: 'error', text: name ? tr('UiFieldError', name, rule) : rule, path: error.path };
}

/** The same for a list of all errors: the service or category, the field and its language first. */
export function errorLine(error: FieldError, config: Config): Issue {
  const issue = errorIssue(error, config);
  const [part, index] = error.path.split('.');
  const service = part === 'services' ? config.services[Number(index)] : undefined;
  const category = part === 'categories' ? config.categories[Number(index)] : undefined;
  const key = fieldKey(error.path);
  const names = [
    service ? serviceName(service, config.defaultLanguage) : '',
    category ? categoryName(category, config.defaultLanguage) : '',
    key ? tr(key) : '',
  ].filter(Boolean);
  const language = /(?:^|\.)texts\.([^.]+)\./.exec(error.path);
  const where = names.join(', ') + (language && names.length ? ` (${language[1]})` : '');
  return where ? { ...issue, text: tr('UiFieldError', where, issue.text) } : issue;
}

export function changeText(change: Change): string {
  return tr(`Change_${change.code}`, change.name);
}

/** Times of the API are UTC; shown in the time of the browser, in the language of the user. */
export function dateTime(utc: string, language: string): string {
  if (!utc) {
    return '';
  }
  const date = new Date(`${utc.replace(' ', 'T')}Z`);
  try {
    return new Intl.DateTimeFormat(language || undefined, { dateStyle: 'medium', timeStyle: 'short' })
      .format(date);
  } catch (e) {
    return utc;
  }
}

/** @param iso YYYY-MM-DD */
export function day(iso: string, language: string): string {
  try {
    return new Intl.DateTimeFormat(language || undefined, { dateStyle: 'medium', timeZone: 'UTC' })
      .format(new Date(`${iso}T00:00:00Z`));
  } catch (e) {
    return iso;
  }
}

/** What the decisions from the website tell about the code there, empty: nothing is wrong. */
export function codeNote(banner: BannerSummary, language: string): string {
  if (isSilent(banner)) {
    return tr('UiNoDecisionYet', banner.liveVersion);
  }
  return hasOldCode(banner) ? tr('UiOldCode', day(banner.lastOldCodeDate, language)) : '';
}

export function number(value: number, language: string): string {
  return new Intl.NumberFormat(language || undefined).format(value);
}

/** 0.106 is "11 %" in German and "11%" in English. */
export function percent(share: number, language: string): string {
  return new Intl.NumberFormat(language || undefined, { style: 'percent' }).format(share);
}

/** What was typed or chosen in the field an event comes from. */
export function valueOf(event: Event): string {
  return (event.target as HTMLInputElement).value;
}
