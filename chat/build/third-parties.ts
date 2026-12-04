import type { ChatLang } from '../src/types';

/**
 * People other than Anass named in the content, and what the chat says instead.
 * The chat speaks about Anass's work: colleagues, clients and contacts stay anonymous.
 * Companies already shown on the site are not listed here: they are public.
 */
export interface ThirdParty {
  name: string;
  replacement: Record<ChatLang, string>;
}

/** Empty after the audit of 2026-12-03: the content names no one besides Anass */
export const thirdParties: readonly ThirdParty[] = [];

/** The text with every listed name replaced by its role */
export function anonymize(
  text: string,
  lang: ChatLang,
  people: readonly ThirdParty[] = thirdParties,
) {
  return people.reduce(
    (result, { name, replacement }) => result.replaceAll(name, replacement[lang]),
    text,
  );
}
