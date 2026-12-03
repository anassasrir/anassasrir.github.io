import { getCollection, type CollectionEntry } from 'astro:content';
import { localizePath, type Locale } from '../i18n';

export type Post = CollectionEntry<'blog'>;

/** Language of an article: the English ones are in the en/ folder */
export const postLang = (post: Post): Locale => (post.id.startsWith('en/') ? 'en' : 'fr');

/** Slug of an article, the same in both languages */
export const postSlug = (post: Post) => post.id.replace(/^en\//, '');

/** Published articles in a language, newest first */
export async function getPosts(lang: Locale = 'fr') {
  const posts = await getCollection('blog', (post) => !post.data.draft && postLang(post) === lang);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export const postUrl = (post: Post) => localizePath(`/blog/${postSlug(post)}`, postLang(post));

/** Average silent reading speed of technical prose */
const WORDS_PER_MINUTE = 220;

/** Reading time of an MDX body: imports and component tags are not read, their texts are */
export function readingMinutes(body = '') {
  const text = body
    .replace(/^import .*$/gm, '')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/[#*`>|_-]/g, ' ');
  const words = text.split(/\s+/).filter((word) => /[\p{L}\d]/u.test(word)).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** "27 novembre 2026" or "November 27, 2026"; dates of the front matter are midnight UTC */
export const formatDate = (date: Date, lang: Locale = 'fr') =>
  date.toLocaleDateString(lang === 'en' ? 'en-US' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** "2026-11-27", for the datetime attribute */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
