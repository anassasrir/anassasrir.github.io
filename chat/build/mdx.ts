import { parse } from 'yaml';
import type { ChatLang } from '../src/types';

/** An article as the chat reads it: plain text, by section, without code */
export interface ArticleText {
  title: string;
  description: string;
  draft: boolean;
  /** The introduction (no heading), then one entry per `##` section */
  sections: { heading?: string; text: string }[];
}

const demoWord: Record<ChatLang, string> = { fr: 'Démo', en: 'Demo' };

/** French puts a space before a colon */
const colon: Record<ChatLang, string> = { fr: ' : ', en: ': ' };

/** Value of a string prop: module="…" or module='…' */
const prop = (tag: string, name: string) =>
  tag
    .match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|\\{(\\d+)\\})`))
    ?.slice(1)
    .find(Boolean);

/** A markdown table as one line per row, each cell named by its column */
function tableToText(lines: string[], lang: ChatLang) {
  const cells = (line: string) =>
    line
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((cell) => cell.trim());
  const [header, , ...rows] = lines;
  const names = cells(header);
  return rows.map((row) =>
    cells(row)
      .map((cell, index) => `${names[index]}${colon[lang]}${cell}`)
      .join(' ; '),
  );
}

/** Markdown marks removed, tables flattened */
function plainMarkdown(text: string, lang: ChatLang) {
  const out: string[] = [];
  const lines = text.split('\n');
  for (let index = 0; index < lines.length; index++) {
    if (lines[index].trim().startsWith('|')) {
      const table: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('|'))
        table.push(lines[index++].trim());
      index--;
      out.push(...tableToText(table, lang));
      continue;
    }
    out.push(lines[index]);
  }
  return out
    .join('\n')
    .replace(/^>\s?/gm, '')
    .replace(/^#{3,6}\s+(.+)$/gm, `$1${colon[lang].trimEnd()}`)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[\s(])_([^_\n]+)_(?=[\s.,;:)]|$)/gm, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Front matter, then the body turned into plain text sections */
export function parseArticle(source: string, lang: ChatLang): ArticleText {
  const normalized = source.replace(/\r\n/g, '\n');
  const [, frontMatter = '', body = normalized] =
    normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const data = parse(frontMatter) as { title: string; description: string; draft?: boolean };

  const text = body
    .replace(/^import .*$/gm, '')
    // Code is never part of the corpus
    .replace(/<CodeBlock[\s\S]*?<\/CodeBlock>/g, '')
    .replace(/```[\s\S]*?```/g, '')
    // Key figures: "scénarios BDD E2E : 151+ — Desktop Chromium…"
    .replace(/<KeyFigures[\s\S]*?\/>/g, (tag) =>
      [
        ...tag.matchAll(
          /value:\s*(?:'([^']*)'|"([^"]*)"),\s*label:\s*(?:'([^']*)'|"([^"]*)"),\s*detail:\s*(?:'([^']*)'|"([^"]*)")/g,
        ),
      ]
        .map(([, v1, v2, l1, l2, d1, d2]) => `- ${l1 ?? l2}${colon[lang]}${v1 ?? v2} — ${d1 ?? d2}`)
        .join('\n'),
    )
    // Video demos: "Démo 1 — Cockpit exécutif : Vue d'ensemble…"
    .replace(
      /<Demo[\s\S]*?\/>/g,
      (tag) =>
        `${demoWord[lang]} ${prop(tag, 'number')} — ${prop(tag, 'module')}${colon[lang]}${prop(tag, 'caption')}`,
    )
    .replace(
      /<ToolHeading[^>]*>([\s\S]*?)<\/ToolHeading>/g,
      (_, heading: string) => `### ${heading.replace(/\s+/g, ' ').trim()}`,
    )
    // Layout components keep their text
    .replace(/<\/?[A-Z][\w.]*(?:\s[^>]*)?>/g, '');

  const sections: ArticleText['sections'] = [];
  for (const [index, part] of text.split(/^## /m).entries()) {
    if (index === 0) {
      const intro = plainMarkdown(part, lang);
      if (intro) sections.push({ text: intro });
      continue;
    }
    const [heading, ...rest] = part.split('\n');
    sections.push({ heading: heading.trim(), text: plainMarkdown(rest.join('\n'), lang) });
  }
  return {
    title: data.title,
    description: data.description,
    draft: data.draft ?? false,
    sections,
  };
}
