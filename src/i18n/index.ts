/**
 * Languages of the site: French at the root, English under /en.
 * The English version is built page by page and stays unlisted until every page is translated
 * (no language switch, no hreflang, kept out of search engines).
 */
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

/** English is listed (language switch, hreflang) and indexed by search engines */
export const englishPublished = true;

/** Pages that exist in English; links to the others stay on the French page */
const translatedPaths = new Set([
  '/',
  '/about',
  '/catch-my-stack',
  '/projects',
  '/formations',
  '/blog',
  '/blog/rss.xml',
]);
/** Every article of the blog exists in both languages (checked by the tests) */
const isTranslated = (path: string) => translatedPaths.has(path) || path.startsWith('/blog/');

/** A text in every language */
export type Localized<T = string> = Record<Locale, T>;

/** The language of a page, from Astro.currentLocale */
export const asLocale = (value: string | undefined): Locale =>
  value === 'en' ? 'en' : defaultLocale;

/** Address of a page of the site in a language: /about → /en/about */
export function localizePath(path: string, lang: Locale) {
  if (lang === defaultLocale) return path;
  const [pathname, hash] = path.split('#');
  if (!isTranslated(pathname)) return path;
  const localized = pathname === '/' ? '/en' : `/en${pathname}`;
  return hash ? `${localized}#${hash}` : localized;
}

/** Address of the same page in the other language, or nothing if it is not translated */
export function alternatePath(pathname: string, lang: Locale) {
  const base = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  if (!isTranslated(base)) return undefined;
  return lang === defaultLocale ? base : localizePath(base, 'en');
}

/** Language of the current document, for the scripts running in the browser */
export const documentLocale = (): Locale => asLocale(document.documentElement.lang);
