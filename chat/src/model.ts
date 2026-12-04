/**
 * Workers AI models answer in slightly different shapes; these helpers read the ones documented
 * so far, so that switching models is a configuration change.
 */

export const EMBEDDING_MODEL = '@cf/baai/bge-m3';

/** The generated text: `response` (most models) or OpenAI-style `choices` / `output` */
export function replyText(result: unknown): string {
  if (typeof result === 'string') return result;
  if (!result || typeof result !== 'object') return '';
  const value = result as {
    response?: unknown;
    choices?: { message?: { content?: unknown } }[];
    output?: { content?: { text?: unknown }[] }[];
  };
  if (typeof value.response === 'string') return value.response;
  const choice = value.choices?.[0]?.message?.content;
  if (typeof choice === 'string') return choice;
  const parts = value.output
    ?.flatMap((item) => item.content ?? [])
    .map((part) => part.text)
    .filter((text): text is string => typeof text === 'string');
  return parts?.join('') ?? '';
}

const isVector = (value: unknown): value is number[] =>
  Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'number');

/** The vectors of an embedding result, one per input text: `data` or `response` */
export function embeddingVectors(result: unknown): number[][] {
  if (!result || typeof result !== 'object') return [];
  const value = result as { data?: unknown; response?: unknown };
  const list = Array.isArray(value.data) ? value.data : value.response;
  return Array.isArray(list) ? list.filter(isVector) : [];
}
