/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** Countries by name: people type "Irland", the configuration holds "IE". */

interface Names {
  of(code: string): string | undefined;
}

/** what the browsers know and the type definitions of the build do not yet */
const INTL = Intl as unknown as {
  DisplayNames?: new (languages: string[], options: { type: string }) => Names;
  getCanonicalLocales(locale: string): string[];
};
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const known: Record<string, Map<string, string>> = {};

function namesIn(language: string): Names | null {
  const { DisplayNames } = INTL;
  try {
    return DisplayNames ? new DisplayNames([language, 'en'], { type: 'region' }) : null;
  } catch (e) {
    return null; // an older browser: codes only
  }
}

function plainName(name: string): string {
  return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{M}]+/gu, ' ')
    .trim();
}

/** A former code such as DD or UK gives the one in use today. */
function today(code: string): string {
  try {
    return INTL.getCanonicalLocales(`und-${code}`)[0].split('-')[1] || code;
  } catch (e) {
    return code;
  }
}

function codesByName(language: string): Map<string, string> {
  if (!known[language]) {
    const codes = new Map<string, string>([['usa', 'US']]);
    [language, 'en'].forEach((l) => {
      const names = namesIn(l);
      LETTERS.forEach((a) => LETTERS.forEach((b) => {
        const code = a + b;
        const name = names ? names.of(code) : code;
        const words = name && name !== code ? plainName(name) : '';
        if (words && !codes.has(words)) {
          codes.set(words, today(code));
        }
      }));
    });
    known[language] = codes;
  }
  return known[language];
}

/** The codes for what was typed; what is no country stays as it is, the check names it. */
export function countryCodes(text: string, language: string): string[] {
  const codes: string[] = [];
  text.split(/[,;\n]/).map((part) => part.trim()).filter(Boolean).forEach((part) => {
    const words = part.split(/\s+/);
    if (words.every((word) => /^[a-z]{2}$/i.test(word))) {
      words.forEach((word) => codes.push(today(word.toUpperCase())));
    } else {
      codes.push(codesByName(language).get(plainName(part)) || part);
    }
  });
  return codes.filter((code, i) => codes.indexOf(code) === i);
}

/** The names of the codes, separated as they can be typed. */
export function countryNames(codes: string[], language: string): string {
  const names = namesIn(language);
  return codes.map((code) => {
    const name = names && /^[A-Z]{2}$/.test(code) ? names.of(code) : code;
    return name && countryCodes(name, language).join() === code ? name : code;
  }).join(', ');
}
