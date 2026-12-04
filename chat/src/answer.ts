import { REFUSED, UNKNOWN } from './prompt';
import { maskSensitive } from './sensitive';
import type { Chunk } from './types';

export type ChatStatus = 'answered' | 'unknown' | 'refused' | 'limit' | 'error';

export interface Source {
  title: string;
  url: string;
}

export interface ChatAnswer {
  status: ChatStatus;
  /** The validated answer, citations removed, sensitive data masked */
  answer?: string;
  /** Pages of the cited extracts, in citation order */
  sources?: Source[];
}

/**
 * The model's reply, checked before anything reaches the visitor:
 * markers become statuses, citations must name extracts given to the model,
 * a reply without a valid citation counts as "unknown", and sensitive data is masked.
 */
export function validateReply(reply: string, extracts: readonly Chunk[]): ChatAnswer {
  const text = reply.trim();
  if (!text || text.includes(UNKNOWN)) return { status: 'unknown' };
  if (text.includes(REFUSED)) return { status: 'refused' };

  const cited = [...text.matchAll(/\[(\d+(?:\s*,\s*\d+)*)\]/g)].flatMap(([, numbers]) =>
    numbers.split(',').map((number) => Number(number.trim())),
  );
  const valid = cited.filter((number) => number >= 1 && number <= extracts.length);
  // A cited extract that was never given means the reply was not grounded
  if (!valid.length || valid.length !== cited.length) return { status: 'unknown' };

  const sources: Source[] = [];
  for (const number of valid) {
    const { title, url } = extracts[number - 1];
    if (!sources.some((source) => source.url === url)) sources.push({ title, url });
  }
  const answer = maskSensitive(text.replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, '').trim());
  return { status: 'answered', answer, sources };
}
