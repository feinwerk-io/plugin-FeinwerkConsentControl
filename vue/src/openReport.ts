/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { h, reactive } from 'vue';
import { createVueApp } from 'CoreHome';
import ReportPanel from './ReportPanel.vue';
import { hasText, nextReport } from './report';
import { Report, ReportAbout, ReportTopic } from './types';

/** what a page of another plugin says, see Feedback/ReportForm.php */
export interface ReportFrom extends ReportAbout {
  idSite: number;
  /** report_ with the name of the report, such as report_overview */
  place: string;
  /** the same as on the page */
  placeName: string;
  topic: ReportTopic;
  /** the name of the user's language by its code */
  names: Record<string, string>;
}

interface Page {
  from: ReportFrom | null;
  report: Report | null;
  /** how often the form was opened: a new one each time, as in the editor */
  opened: number;
  isOpen: boolean;
  isSent: boolean;
}

/** what somebody writes stays with the page until it is sent */
const page: Page = reactive({
  from: null, report: null, opened: 0, isOpen: false, isSent: false,
});
let isMounted = false;
let form: { close: () => void } | null = null;

function panel() {
  return page.from && page.report ? h(ReportPanel, {
    key: page.opened,
    ref: (el: unknown) => { form = el as typeof form; },
    idSite: page.from.idSite,
    report: page.report,
    feedback: page.from,
    names: page.from.names,
    placeName: page.from.placeName,
    onSent: () => { page.isSent = true; },
    onClosed: () => { page.isOpen = false; },
  }) : null;
}

function mount() {
  createVueApp({ render: panel }).mount(document.createElement('div'));
  window.addEventListener('beforeunload', (event) => {
    if (page.isOpen && !page.isSent && hasText(page.report)) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
  // a step back in the browser changes the page behind the form
  window.addEventListener('hashchange', () => {
    if (page.isOpen && form) {
      form.close();
    }
  });
  isMounted = true;
}

function hasTexts(): boolean {
  const { piwik_translations: texts } = window as unknown as {
    piwik_translations?: Record<string, string>;
  };
  return !!texts && 'FeinwerkConsentControl_ReportTitle' in texts;
}

/**
 * Opens the form for a report on a page of another plugin.
 *
 * @return false: not possible here, so the caller leads to the contact page
 */
export default function openReport(from: ReportFrom): boolean {
  if (!hasTexts()) {
    return false;
  }
  const kept = page.isSent ? null : page.report;
  // the topic of the page is a guess, the one of a text that somebody has begun is not
  page.report = nextReport(kept, from.place, kept && hasText(kept) ? kept.topic : from.topic);
  page.from = from;
  page.isSent = false;
  page.isOpen = true;
  page.opened += 1;
  if (!isMounted) {
    mount();
  }
  return true;
}
