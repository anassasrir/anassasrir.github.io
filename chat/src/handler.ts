/**
 * The chat endpoint: POST /ask with { question, lang, page?, history?, token }.
 * Checks the origin, the Turnstile token, the rate and the daily cap; finds the passages of the site
 * closest to the question; asks the model only when one is relevant; returns a checked answer.
 * The bindings are interfaces, so the tests run it with fakes, without Cloudflare.
 */
import { validateReply, type ChatAnswer } from './answer';
import { EMBEDDING_MODEL, embeddingVectors, replyText } from './model';
import { buildMessages, type Turn } from './prompt';
import { retrieve, type Vectors } from './retrieve';
import { maskSensitive } from './sensitive';
import type { ChatLang, Chunk } from './types';

export interface AiBinding {
  run(model: string, input: Record<string, unknown>): Promise<unknown>;
}

export interface RateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface Statement {
  bind(...values: unknown[]): Statement;
  run(): Promise<unknown>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}

export interface Database {
  prepare(query: string): Statement;
}

export interface ChatEnv {
  AI: AiBinding;
  DB: Database;
  RATE_LIMITER: RateLimiter;
  TURNSTILE_SECRET: string;
  /** Workers AI model that writes the answers */
  MODEL: string;
  /** Minimum cosine similarity of a relevant passage */
  MIN_SCORE: string;
  /** Questions answered per day, below the free quota */
  DAILY_CAP: string;
  /** Comma-separated origins allowed to call the chat */
  ALLOWED_ORIGINS: string;
}

export interface ChatDeps {
  corpus: readonly Chunk[];
  vectors: Vectors;
  fetch: typeof fetch;
  now: () => Date;
}

export interface AskBody {
  question: string;
  lang: ChatLang;
  page?: string;
  history: Turn[];
  token: string;
}

export const MAX_QUESTION = 500;
const MAX_TURN = 1500;
/**
 * Room for the answer and for the reasoning gpt-oss writes before it (an answer about the courses
 * took 564 tokens): a lower limit cuts answers mid-sentence
 */
const MAX_TOKENS = 1200;
/** The last 4 exchanges */
const MAX_HISTORY = 8;
/** Questions kept in the log */
export const LOG_DAYS = 30;

const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/** The request body if it is well formed, or undefined */
export function parseBody(value: unknown): AskBody | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const body = value as Record<string, unknown>;
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  if (!question || question.length > MAX_QUESTION) return undefined;
  if (body.lang !== 'fr' && body.lang !== 'en') return undefined;
  if (typeof body.token !== 'string' || !body.token || body.token.length > 2048) return undefined;
  const page =
    typeof body.page === 'string' && body.page.startsWith('/') && body.page.length <= 200
      ? body.page
      : undefined;
  const rawHistory = Array.isArray(body.history) ? body.history.slice(-MAX_HISTORY) : [];
  const history = rawHistory.filter(
    (turn): turn is Turn =>
      !!turn &&
      typeof turn === 'object' &&
      (turn.role === 'user' || turn.role === 'assistant') &&
      typeof turn.content === 'string' &&
      turn.content.length > 0 &&
      turn.content.length <= MAX_TURN,
  );
  return { question, lang: body.lang, page, history, token: body.token };
}

function corsHeaders(origin: string) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

const json = (body: ChatAnswer, status: number, origin: string) =>
  Response.json(body, {
    status,
    headers: { ...corsHeaders(origin), 'Cache-Control': 'no-store' },
  });

async function verifyTurnstile(token: string, ip: string, env: ChatEnv, deps: ChatDeps) {
  try {
    const response = await deps.fetch(TURNSTILE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
    });
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

/** Counts the question in today's total and tells whether it is over the cap */
async function overDailyCap(env: ChatEnv, day: string) {
  const row = await env.DB.prepare(
    'INSERT INTO usage (day, count) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET count = count + 1 RETURNING count',
  )
    .bind(day)
    .first<{ count: number }>();
  return (row?.count ?? 0) > Number(env.DAILY_CAP);
}

/** Anonymized log: the question with sensitive data masked, no IP and no user agent */
async function log(env: ChatEnv, body: AskBody, answer: ChatAnswer, started: number, now: Date) {
  try {
    await env.DB.prepare(
      'INSERT INTO questions (created_at, lang, page, question, status, sources, latency_ms) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(
        now.toISOString(),
        body.lang,
        body.page ?? null,
        maskSensitive(body.question),
        answer.status,
        JSON.stringify(answer.sources?.map((source) => source.url) ?? []),
        Date.now() - started,
      )
      .run();
  } catch {
    // The log never blocks an answer
  }
}

/** Answers a well-formed, allowed question */
export async function answerQuestion(body: AskBody, env: ChatEnv, deps: ChatDeps) {
  let questionVector: number[] | undefined;
  try {
    questionVector = embeddingVectors(
      await env.AI.run(EMBEDDING_MODEL, { text: [body.question] }),
    )[0];
  } catch {
    // Without the vector, the words of the question still find passages
  }
  const extracts = retrieve(body.question, questionVector, deps.corpus, deps.vectors, body.lang, {
    minScore: Number(env.MIN_SCORE),
    page: body.page,
  }).map(({ chunk }) => chunk);
  if (!extracts.length) return { status: 'unknown' } satisfies ChatAnswer;

  const messages = buildMessages(body.question, extracts, body.history, body.lang, deps.now());
  const result = await env.AI.run(env.MODEL, {
    messages,
    max_tokens: MAX_TOKENS,
    temperature: 0.1,
  });
  return validateReply(replyText(result), extracts);
}

export async function handleRequest(request: Request, env: ChatEnv, deps: ChatDeps) {
  const origin = request.headers.get('Origin') ?? '';
  const allowed = env.ALLOWED_ORIGINS.split(',').map((item) => item.trim());
  if (!allowed.includes(origin)) return new Response('Forbidden', { status: 403 });
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (new URL(request.url).pathname !== '/ask') return json({ status: 'error' }, 404, origin);
  if (request.method !== 'POST') return json({ status: 'error' }, 405, origin);

  const body = parseBody(await request.json().catch(() => undefined));
  if (!body) return json({ status: 'error' }, 400, origin);

  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (!(await verifyTurnstile(body.token, ip, env, deps))) {
    return json({ status: 'error' }, 403, origin);
  }
  if (!(await env.RATE_LIMITER.limit({ key: ip })).success) {
    return json({ status: 'limit' }, 429, origin);
  }

  const started = Date.now();
  const now = deps.now();
  try {
    if (await overDailyCap(env, now.toISOString().slice(0, 10))) {
      return json({ status: 'limit' }, 200, origin);
    }
    const answer = await answerQuestion(body, env, deps);
    await log(env, body, answer, started, now);
    return json(answer, 200, origin);
  } catch (error) {
    // The reason only, never the question: it shows in the Worker logs
    console.error('chat: answer failed:', error instanceof Error ? error.message : String(error));
    return json({ status: 'error' }, 502, origin);
  }
}

/** Daily clean-up: questions older than LOG_DAYS days, and past daily counters */
export async function purge(env: ChatEnv, now: Date) {
  const limit = new Date(now.getTime() - LOG_DAYS * 86_400_000);
  await env.DB.prepare('DELETE FROM questions WHERE created_at < ?')
    .bind(limit.toISOString())
    .run();
  await env.DB.prepare('DELETE FROM usage WHERE day < ?')
    .bind(now.toISOString().slice(0, 10))
    .run();
}
