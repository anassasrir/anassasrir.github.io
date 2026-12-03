import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published articles, newest first */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export const postUrl = (post: Post) => `/blog/${post.id}`;

/** Average silent reading speed of technical French prose */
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

/** "27 novembre 2026"; dates of the front matter are midnight UTC */
export const formatDate = (date: Date) =>
  date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** "2026-11-27", for the datetime attribute */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
