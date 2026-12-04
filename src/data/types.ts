import type { Localized } from '../i18n';

/** Text of an item as the ⌘K palette shows and searches it */
export interface SearchText {
  title: string;
  subtitle: string;
  /** Emoji shown next to the result */
  icon: string;
  /** Full text searched word by word (bullets, descriptions, metrics) */
  content: string;
  /** Extra terms (synonyms, years, tools) that are not in the visible text */
  keywords: readonly string[];
}

/** One result of the ⌘K palette */
export interface SearchEntry extends SearchText {
  id: string;
  /** Page, anchor, external link, file, or `action:open-contact` / `action:open-chat` / `action:open-qr` */
  url: string;
  /** Group title in the palette */
  category: string;
  /** Hint shown on the selected result */
  action: string;
}

/** Search text written in both languages; the keywords serve both */
export interface LocalizedSearchText {
  title: Localized;
  subtitle: Localized;
  icon: string;
  content: Localized;
  keywords: readonly string[];
}

/** An entry of the search index before it is rendered in one language */
export interface LocalizedSearchEntry extends LocalizedSearchText {
  id: string;
  /** French address of a page of the site (localized when rendered), a link, a file or an action */
  url: string;
  category: Localized;
  action: Localized;
}
