import type { Locale } from '../i18n';
import { localizePath } from '../i18n';
import { getPosts, postUrl } from './blog';

const escape = (text: string) => text.replace(/[<>&'"]/g, (char) => `&#${char.charCodeAt(0)};`);

const channel = {
  fr: {
    title: "Blog d'Anass Asrir",
    description: "Retours d'expérience en ingénierie qualité, automatisation E2E et CI/CD.",
    language: 'fr-FR',
  },
  en: {
    title: "Anass Asrir's blog",
    description: 'Field notes on quality engineering, E2E automation and CI/CD.',
    language: 'en-US',
  },
};

/** RSS 2.0 feed of the blog in a language, for feed readers */
export async function rssFeed(lang: Locale, site: URL | undefined) {
  const posts = await getPosts(lang);
  const { title, description, language } = channel[lang];
  const blogUrl = new URL(localizePath('/blog', lang), site).href;
  const items = posts
    .map((post) => {
      const url = new URL(postUrl(post), site).href;
      return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.data.description)}</description>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
${post.data.tags.map((tag) => `      <category>${escape(tag)}</category>`).join('\n')}
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(title)}</title>
    <link>${blogUrl}</link>
    <description>${escape(description)}</description>
    <language>${language}</language>
    <atom:link href="${new URL(localizePath('/blog/rss.xml', lang), site).href}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
