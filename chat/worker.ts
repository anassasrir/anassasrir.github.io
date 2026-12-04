/**
 * Cloudflare Worker of the site chat. The corpus is committed (chat/corpus.json); its vectors are
 * computed at deploy time by `pnpm chat:embed` (chat/.generated/vectors.json).
 */
import corpus from './corpus.json';
import generated from './.generated/vectors.json';
import { handleRequest, purge, type ChatEnv } from './src/handler';
import type { Vectors } from './src/retrieve';
import type { Chunk } from './src/types';

const deps = {
  corpus: corpus as Chunk[],
  vectors: (generated as { vectors: Vectors }).vectors,
  fetch: fetch.bind(globalThis),
  now: () => new Date(),
};

export default {
  fetch: (request: Request, env: ChatEnv) => handleRequest(request, env, deps),
  scheduled: (_event: unknown, env: ChatEnv) => purge(env, new Date()),
};
