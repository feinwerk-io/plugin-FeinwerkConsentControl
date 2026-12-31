/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { Report, ReportTopic } from './types';

/** the server takes no more characters for what a report is about */
const DETAIL = 60;

/** The form is opened: what somebody has written before and not sent stays. */
export function nextReport(
  kept: Report | null,
  place: string,
  topic: ReportTopic,
  detail = '',
): Report {
  const known = Array.from(detail).slice(0, DETAIL).join('');
  return {
    topic,
    place,
    details: { ...(kept ? kept.details : {}), ...(known ? { [topic]: known } : {}) },
    message: kept ? kept.message : '',
    email: kept ? kept.email : '',
  };
}

export function hasText(report: Report | null): boolean {
  return !!report && report.message.trim() !== '';
}
