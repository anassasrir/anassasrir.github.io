/**
 * Data the chat must never show: contact details, bank details, keys, tokens and passwords.
 * The corpus build fails when its text matches, and the Worker masks any match in an answer.
 */

export type SensitiveKind =
  | 'url-credentials'
  | 'email'
  | 'jwt'
  | 'bearer'
  | 'api-key'
  | 'credential'
  | 'uuid'
  | 'iban'
  | 'phone'
  | 'opaque-token';

export interface SensitiveMatch {
  kind: SensitiveKind;
  text: string;
  index: number;
}

/** Most specific first, so that a key inside a URL is reported once, as the URL */
const patterns: readonly { kind: SensitiveKind; pattern: RegExp }[] = [
  { kind: 'url-credentials', pattern: /\b[a-z][a-z\d+.-]*:\/\/[^\s/:@]+:[^\s/@]+@\S*/gi },
  { kind: 'email', pattern: /[\w.%+-]+@[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}/gi },
  { kind: 'jwt', pattern: /\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g },
  { kind: 'bearer', pattern: /\bBearer\s+[\w.~+/-]{16,}=*/gi },
  {
    kind: 'api-key',
    pattern:
      /\b(?:sk|pk|rk)[-_][\w-]{16,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bAKIA[\dA-Z]{16}\b|\bxox[abprs]-[\w-]{10,}|\bAIza[\w-]{35}|\b0x4[\w-]{20,}/g,
  },
  {
    kind: 'credential',
    pattern:
      /\b(?:password|passwd|pwd|mot de passe|secret|api[_-]?key|access[_-]?key|token)\s*[:=]\s*['"]?[^\s'"]{6,}/gi,
  },
  { kind: 'uuid', pattern: /\b[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}\b/gi },
  { kind: 'iban', pattern: /\b[A-Z]{2}\d{2}(?: ?[A-Z\d]{4}){3,7}(?: ?[A-Z\d]{1,3})?\b/g },
  {
    kind: 'phone',
    pattern:
      /(?:\+|\b00)\d{1,3}[ .-]?\(?\d{1,4}\)?(?:[ .-]?\d{2,4}){2,4}\b|\b0[1-9](?:[ .-]?\d{2}){4}\b/g,
  },
  // Random strings: mixed case and digits, or long hexadecimal
  {
    kind: 'opaque-token',
    pattern:
      /\b(?=[\w+-]*\d)(?=[\w+-]*[a-z])(?=[\w+-]*[A-Z])[\w+-]{32,}|\b(?=[\da-f]*\d)(?=[\da-f]*[a-f])[\da-f]{32,}\b/g,
  },
];

/** Every sensitive match of a text, in reading order; a part matched once is not reported again */
export function findSensitive(text: string): SensitiveMatch[] {
  const found: SensitiveMatch[] = [];
  for (const { kind, pattern } of patterns) {
    for (const match of text.matchAll(pattern)) {
      const start = match.index;
      const end = start + match[0].length;
      const overlaps = found.some(
        (other) => start < other.index + other.text.length && other.index < end,
      );
      if (!overlaps) found.push({ kind, text: match[0], index: start });
    }
  }
  return found.sort((a, b) => a.index - b.index);
}

/** Shown instead of a masked part */
export const MASK = '[•••]';

/** The text with every sensitive match masked */
export function maskSensitive(text: string) {
  let masked = text;
  for (const { text: part, index } of findSensitive(text).reverse()) {
    masked = masked.slice(0, index) + MASK + masked.slice(index + part.length);
  }
  return masked;
}
