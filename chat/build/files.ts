import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ChatLang, Chunk } from '../src/types';
import { buildCorpus, type ArticleSource } from './corpus';

/** Paths from the root of the repository, where the scripts and tests run */
export const corpusFile = 'chat/corpus.json';
const blogDir = 'src/content/blog';

/** The MDX articles of a language: French at the root of the blog folder, English in en/ */
export function readArticles(lang: ChatLang): ArticleSource[] {
  const dir = lang === 'fr' ? blogDir : join(blogDir, 'en');
  return readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .sort()
    .map((file) => ({
      slug: file.replace(/\.mdx$/, ''),
      source: readFileSync(join(dir, file), 'utf8'),
    }));
}

/** The whole corpus, French then English */
export const readCorpus = (): Chunk[] => [
  ...buildCorpus('fr', readArticles('fr')),
  ...buildCorpus('en', readArticles('en')),
];

export const serializeCorpus = (corpus: readonly Chunk[]) => `${JSON.stringify(corpus, null, 2)}\n`;
