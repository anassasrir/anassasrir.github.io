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
  /** Page, anchor, external link, file, or `action:open-contact` / `action:open-qr` */
  url: string;
  /** Group title in the palette */
  category: string;
  /** Hint shown on the selected result */
  action: string;
}
