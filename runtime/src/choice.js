// The visitor's choice as one short text: "1.<asked>.<time>.<kind>.<id>.<service~service>".
// Reading is strict on purpose: whatever does not match exactly is no choice, and without a choice nothing is allowed.

const FORMAT = /^1\.(\d{1,6})\.([0-9a-z]{5,8})\.([ars])\.([A-Za-z0-9_-]{22})?\.([a-z][a-z0-9_-]{0,39}(?:~[a-z][a-z0-9_-]{0,39})*)?$/;
const DAY = 86400;

// kind: a = everything accepted, r = everything optional refused, s = own selection
export function parseChoice(text) {
  const m = typeof text === 'string' && text.length < 4000 ? FORMAT.exec(text) : null;
  if (!m) {
    return null;
  }
  const granted = m[5] ? m[5].split('~') : [];
  if (m[3] === 'r' && granted.length) {
    return null;
  }
  return { revision: +m[1], time: parseInt(m[2], 36), kind: m[3], id: m[4] || '', granted };
}

export function formatChoice(choice) {
  return ['1', choice.revision, choice.time.toString(36), choice.kind, choice.id, choice.granted.join('~')].join('.');
}

export function isValidChoice(choice, rules, now) {
  if (!choice || choice.revision !== rules.askRevision) {
    return false;
  }
  const age = now - choice.time;
  const days = choice.kind === 'r' ? rules.rejectDays : rules.acceptDays;
  // a clock that is a little off is fine, a time far in the future is not
  return age > -DAY && age <= days * DAY;
}
