/** Languages of the site */
export type ChatLang = 'fr' | 'en';

/** A passage of the site the chat can quote */
export interface Chunk {
  /** Stable id, the same in both languages: "experience-anatec", "article-<slug>-3" */
  id: string;
  lang: ChatLang;
  /** Page of the site it comes from, in its language, with an anchor when there is one */
  url: string;
  /** Shown on the source link under an answer */
  title: string;
  text: string;
}
