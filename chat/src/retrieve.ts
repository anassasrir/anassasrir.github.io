import { matchToken, normalizeText } from '../../src/scripts/site/search';
import type { ChatLang, Chunk } from './types';

/** Vectors of the corpus passages, keyed by `${lang}:${id}` (computed at deploy time) */
export type Vectors = Readonly<Record<string, readonly number[]>>;

export const vectorKey = (chunk: Pick<Chunk, 'lang' | 'id'>) => `${chunk.lang}:${chunk.id}`;

export interface Scored {
  chunk: Chunk;
  /** Cosine similarity with the question, 0 when the passage has no vector */
  semantic: number;
  /** Share of the question's words found in the passage, 0 to 1 */
  keyword: number;
  score: number;
}

export interface RetrieveOptions {
  /** Below this similarity, and without enough matching words, a passage is not relevant */
  minScore: number;
  /** Path of the page the visitor is on: its passages come first on a tie */
  page?: string;
  /** Passages given to the model */
  limit?: number;
}

/** Words too common to tell passages apart */
const STOP_WORDS = new Set(
  (
    'les des une est que qui pour dans sur avec par pas son ses aux ces cette mais plus tout ' +
    'quel quels quelle quelles comment quoi elle il ils fait faire avez avoir etre sont ' +
    'the and for are was with what which who how does did has have his her its about from ' +
    'that this your you can tell anass asrir'
  ).split(' '),
);

/**
 * Weight of the matching words next to the similarity; words in the title count a little more
 * (a question about Docker first finds the passage about Docker); bonus of the current page
 */
const KEYWORD_WEIGHT = 0.15;
const TITLE_WEIGHT = 0.1;
const PAGE_BONUS = 0.05;
/** Share of the question's words a passage needs to be relevant without a close vector */
const KEYWORD_RELEVANT = 0.6;

export function cosine(a: readonly number[], b: readonly number[]) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let index = 0; index < a.length; index++) {
    dot += a[index] * b[index];
    normA += a[index] * a[index];
    normB += b[index] * b[index];
  }
  return normA && normB ? dot / Math.sqrt(normA * normB) : 0;
}

/** Significant words of a question */
export const questionWords = (question: string) =>
  [...new Set(normalizeText(question).split(' '))].filter(
    (word) => word.length >= 3 && !STOP_WORDS.has(word),
  );

const pathOf = (url: string) => url.split('#')[0];

/**
 * The passages of the visitor's language closest to the question, best first.
 * Empty when none is relevant: the chat then says it does not know, without calling the model.
 */
export function retrieve(
  question: string,
  questionVector: readonly number[] | undefined,
  corpus: readonly Chunk[],
  vectors: Vectors,
  lang: ChatLang,
  { minScore, page, limit = 6 }: RetrieveOptions,
): Scored[] {
  const words = questionWords(question);
  const scored = corpus
    .filter((chunk) => chunk.lang === lang)
    .map((chunk): Scored => {
      const vector = vectors[vectorKey(chunk)];
      const semantic = questionVector && vector ? cosine(questionVector, vector) : 0;
      const target = `${chunk.title} ${chunk.text}`;
      const share = (text: string) =>
        words.length ? words.filter((word) => matchToken(text, word)).length / words.length : 0;
      const keyword = share(target);
      const bonus =
        TITLE_WEIGHT * share(chunk.title) +
        (page && pathOf(chunk.url) === pathOf(page) ? PAGE_BONUS : 0);
      return { chunk, semantic, keyword, score: semantic + KEYWORD_WEIGHT * keyword + bonus };
    })
    .sort((a, b) => b.score - a.score);

  const relevant = (item: Scored) => item.semantic >= minScore || item.keyword >= KEYWORD_RELEVANT;
  if (!scored.some(relevant)) return [];
  return scored.slice(0, limit);
}
