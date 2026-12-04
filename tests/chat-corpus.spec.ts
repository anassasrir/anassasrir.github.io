import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { MAX_WORDS } from '../chat/build/corpus';
import { corpusFile, readCorpus, serializeCorpus } from '../chat/build/files';
import { anonymize } from '../chat/build/third-parties';
import { findSensitive } from '../chat/src/sensitive';
import { experiences } from '../src/data/experiences';
import { profile } from '../src/data/profile';
import { projects } from '../src/data/projects';
import { stacks } from '../src/data/stacks';

// What the chat knows about the site, without a browser

const corpus = readCorpus();

test('the committed corpus is the one built from the content', () => {
  expect(readFileSync(corpusFile, 'utf8'), 'run `pnpm chat:corpus`').toBe(serializeCorpus(corpus));
});

test('the corpus covers the site in both languages', () => {
  for (const lang of ['fr', 'en'] as const) {
    const ids = corpus.filter((chunk) => chunk.lang === lang).map((chunk) => chunk.id);
    for (const id of ['profile', 'contact', 'site', 'key-figures', 'skills', 'course-syllabus']) {
      expect(ids).toContain(id);
    }
    for (const job of experiences) expect(ids).toContain(`experience-${job.id}`);
    for (const project of projects) expect(ids).toContain(`project-${project.id}`);
    for (const stack of stacks) expect(ids).toContain(`stack-${stack.id}`);
    expect(ids.some((id) => id.startsWith('article-'))).toBe(true);
  }
});

test('each passage is short, unique and points to a page in its language', () => {
  const keys = corpus.map((chunk) => `${chunk.lang}:${chunk.id}`);
  expect(new Set(keys).size).toBe(keys.length);
  for (const chunk of corpus) {
    const words = chunk.text.split(/\s+/).filter(Boolean).length;
    expect(words, chunk.id).toBeGreaterThan(5);
    expect(words, chunk.id).toBeLessThanOrEqual(MAX_WORDS);
    expect(chunk.title, chunk.id).not.toBe('');
    if (chunk.lang === 'en') expect(chunk.url, chunk.id).toMatch(/^\/en(\/|#|$)/);
    else expect(chunk.url, chunk.id).not.toMatch(/^\/en(\/|#|$)/);
  }
});

test('the corpus holds no sensitive data, no code and no private detail of the profile', () => {
  const text = JSON.stringify(corpus);
  expect(corpus.flatMap((chunk) => findSensitive(`${chunk.title}\n${chunk.text}`))).toEqual([]);
  expect(text).not.toContain(profile.email);
  expect(text).not.toContain(profile.web3formsKey);
  expect(text).not.toContain('.pdf');
  // The code samples of the article stay out
  expect(text).not.toContain('import {');
  expect(text).not.toContain('CF-Access-Client');
});

test('people other than Anass are replaced by their role', () => {
  const people = [{ name: 'Jane Doe', replacement: { fr: 'une collègue', en: 'a colleague' } }];
  expect(anonymize('Projet mené avec Jane Doe.', 'fr', people)).toBe(
    'Projet mené avec une collègue.',
  );
  expect(anonymize('Built with Jane Doe.', 'en', people)).toBe('Built with a colleague.');
});
