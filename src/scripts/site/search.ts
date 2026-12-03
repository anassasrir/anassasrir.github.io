import type { SearchEntry } from '../../data/types';

/** A result of the palette: the entry, with the line shown under its title */
export interface SearchResult extends SearchEntry {
  displaySubtitle: string;
}

/** Lower case, without accents or punctuation, single spaces */
export function normalizeText(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Whether a searched word is in a text, accepting a plural for a singular and the reverse */
export function matchToken(target: string, token: string) {
  const text = normalizeText(target);
  const word = normalizeText(token);
  if (!text || !word) return false;
  if (text.includes(word)) return true;
  // critiques ↔ critique, tests ↔ test, travaux ↔ travau(x)
  if (word.length > 3 && word.endsWith('s') && text.includes(word.slice(0, -1))) return true;
  if (text.length > 3 && text.endsWith('s') && text.slice(0, -1) === word) return true;
  if (word.length > 4 && word.endsWith('x') && text.includes(word.slice(0, -1))) return true;
  return false;
}

/** The words around the first match, like grep: "...five before the word and six after..." */
export function extractSnippet(fullText: string, query: string) {
  const words = fullText.split(/\s+/);
  const tokens = normalizeText(query).split(' ').filter(Boolean);
  const index = words.findIndex((word) => tokens.some((token) => matchToken(word, token)));
  if (index === -1) return '';

  const start = Math.max(0, index - 5);
  const end = Math.min(words.length, index + 7);
  const snippet = words.slice(start, end).join(' ');
  return `${start > 0 ? '...' : ''}${snippet}${end < words.length ? '...' : ''}`;
}

// Weight of a match in each field
const SCORES = { title: 100, keywords: 50, content: 35, category: 30, subtitle: 25 };

/**
 * Entries matching every word of the query, best first. A word found only in the content
 * shows the passage around it instead of the subtitle. An empty query lists every entry.
 */
export function searchEntries(index: readonly SearchEntry[], query: string): SearchResult[] {
  const clean = normalizeText(query);
  if (!clean) return index.map((entry) => ({ ...entry, displaySubtitle: entry.subtitle }));
  const tokens = clean.split(' ');

  const scored = index.flatMap((entry) => {
    let score = 0;
    let inContent = false;
    for (const token of tokens) {
      let tokenScore = 0;
      if (matchToken(entry.title, token)) tokenScore += SCORES.title;
      if (entry.keywords.some((keyword) => matchToken(keyword, token))) {
        tokenScore += SCORES.keywords;
      }
      if (matchToken(entry.category, token)) tokenScore += SCORES.category;
      if (matchToken(entry.subtitle, token)) tokenScore += SCORES.subtitle;
      if (matchToken(entry.content, token)) {
        tokenScore += SCORES.content;
        inContent = true;
      }
      if (tokenScore === 0) return [];
      score += tokenScore;
    }
    const snippet = inContent ? extractSnippet(entry.content, clean) : '';
    const displaySubtitle = snippet ? `Extrait : "${snippet}"` : entry.subtitle;
    return [{ result: { ...entry, displaySubtitle }, score }];
  });

  return scored.sort((a, b) => b.score - a.score).map(({ result }) => result);
}
