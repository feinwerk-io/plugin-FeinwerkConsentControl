/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { Config } from './types';

type Behaviour = Config['behaviour'];
export type OpenField = 'openSeconds' | 'openScroll';

/** the largest number the server takes; 0 means off */
export const OPEN_LIMITS: Record<OpenField, number> = { openSeconds: 600, openScroll: 100 };

/** To begin with: also who reads without scrolling is asked. */
export const OPEN_DEFAULTS: Record<OpenField, number> = { openSeconds: 20, openScroll: 25 };

export function isInRange(field: OpenField, value: unknown): boolean {
  return Number.isInteger(value) && Number(value) >= 1 && Number(value) <= OPEN_LIMITS[field];
}

/** Changes when the banner opens. The triggers stay, so that they are there again with "later". */
export function chooseOpening(behaviour: Behaviour, opens: string): Behaviour {
  const next = { ...behaviour, opens };
  if (opens !== 'later') {
    // what is wrong must not stay where nobody sees it: the draft could not be saved
    (Object.keys(OPEN_LIMITS) as OpenField[]).forEach((field) => {
      next[field] = isInRange(field, next[field]) ? next[field] : 0;
    });
  } else if (!next.openSeconds && !next.openScroll && !next.openInteraction) {
    Object.assign(next, OPEN_DEFAULTS);
  }
  return next;
}
