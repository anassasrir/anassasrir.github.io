/**
 * Computes the vectors of the corpus with Workers AI: `pnpm chat:embed`.
 * Needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Workers AI); without them, writes an empty
 * file so that the Worker still runs locally, finding passages by their words only.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { EMBEDDING_MODEL, embeddingVectors } from '../src/model';
import { vectorKey } from '../src/retrieve';
import type { Chunk } from '../src/types';
import { corpusFile } from './files';

const outputDir = 'chat/.generated';
const outputFile = `${outputDir}/vectors.json`;
const BATCH = 20;

const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
const corpus = JSON.parse(readFileSync(corpusFile, 'utf8')) as Chunk[];
const vectors: Record<string, number[]> = {};

if (!account || !token) {
  console.warn('No Cloudflare credentials: writing empty vectors (search by words only).');
} else {
  for (let start = 0; start < corpus.length; start += BATCH) {
    const batch = corpus.slice(start, start + BATCH);
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${EMBEDDING_MODEL}`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: batch.map((chunk) => `${chunk.title}\n${chunk.text}`) }),
      },
    );
    if (!response.ok) throw new Error(`Workers AI answered ${response.status}`);
    const { result } = (await response.json()) as { result: unknown };
    const found = embeddingVectors(result);
    if (found.length !== batch.length) {
      throw new Error(`Expected ${batch.length} vectors, got ${found.length}`);
    }
    batch.forEach((chunk, index) => {
      // Six decimals are plenty for a cosine and keep the Worker small
      vectors[vectorKey(chunk)] = found[index].map((value) => Math.round(value * 1e6) / 1e6);
    });
  }
  const sizes = new Set(Object.values(vectors).map((vector) => vector.length));
  if (sizes.size !== 1) throw new Error(`Vectors of different sizes: ${[...sizes].join(', ')}`);
  console.log(`${corpus.length} vectors of ${[...sizes][0]} dimensions.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, JSON.stringify({ model: EMBEDDING_MODEL, vectors }));
