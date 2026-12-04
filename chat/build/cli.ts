/**
 * Builds chat/corpus.json from the site's content: `pnpm chat:corpus`.
 * With --check, only verifies that the committed corpus is up to date (CI).
 * Fails when the corpus holds sensitive data, naming the passage and the match.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { findSensitive } from '../src/sensitive';
import { corpusFile, readCorpus, serializeCorpus } from './files';

const check = process.argv.includes('--check');
const corpus = readCorpus();

const leaks = corpus.flatMap((chunk) =>
  findSensitive(`${chunk.title}\n${chunk.text}`).map(
    (match) => `${chunk.lang} ${chunk.id}: ${match.kind} "${match.text}"`,
  ),
);
if (leaks.length) {
  console.error(
    `Sensitive data in the chat corpus, remove it from the content or the corpus:\n${leaks.join('\n')}`,
  );
  process.exit(1);
}

const json = serializeCorpus(corpus);
if (check) {
  const committed = readFileSync(corpusFile, 'utf8');
  if (committed !== json) {
    console.error('chat/corpus.json is out of date: run `pnpm chat:corpus` and commit the result.');
    process.exit(1);
  }
  console.log(`Chat corpus up to date: ${corpus.length} passages, no sensitive data.`);
} else {
  writeFileSync(corpusFile, json);
  console.log(`chat/corpus.json: ${corpus.length} passages, no sensitive data.`);
}
