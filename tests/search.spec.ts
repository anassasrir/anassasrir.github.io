import { expect, test } from '@playwright/test';
import type { SearchEntry } from '../src/data/types';
import {
  extractSnippet,
  matchToken,
  normalizeText,
  searchEntries,
} from '../src/scripts/site/search';

// The search engine of the palette, without a browser

const entry = (fields: Partial<SearchEntry> & Pick<SearchEntry, 'id'>): SearchEntry => ({
  url: '/',
  category: 'Pages',
  action: 'Aller ↵',
  title: '',
  subtitle: '',
  icon: '•',
  content: '',
  keywords: [],
  ...fields,
});

test('text is compared without case, accents or punctuation', () => {
  expect(normalizeText('  Écosystème, CI/CD & Qualité ! ')).toBe('ecosysteme ci cd qualite');
});

test('a word matches its plural and its singular', () => {
  expect(matchToken('défauts critiques', 'critique')).toBe(true);
  expect(matchToken('test', 'tests')).toBe(true);
  expect(matchToken('Playwright', 'cypress')).toBe(false);
});

test('the snippet shows the words around the first match', () => {
  const text = 'un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze';
  expect(extractSnippet(text, 'huit')).toBe(
    '...trois quatre cinq six sept huit neuf dix onze douze treize quatorze...',
  );
  expect(extractSnippet(text, 'absent')).toBe('');
});

test('results match every word, best first, with a snippet for words found in the text', () => {
  const index = [
    entry({ id: 'content', title: 'Parcours', content: 'Suite Cypress rapide et stable' }),
    entry({ id: 'title', title: 'Tests Cypress', subtitle: 'Projet' }),
    entry({ id: 'other', title: 'Formations' }),
  ];
  const results = searchEntries(index, 'cypress');
  expect(results.map(({ id }) => id)).toEqual(['title', 'content']);
  expect(results[0].displaySubtitle).toBe('Projet');
  expect(results[1].displaySubtitle).toBe('Extrait : "Suite Cypress rapide et stable"');

  expect(searchEntries(index, 'cypress formations')).toEqual([]);
  expect(searchEntries(index, '')).toHaveLength(index.length);
});
