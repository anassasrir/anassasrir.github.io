import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../../lib/blog';

const escape = (text: string) => text.replace(/[<>&'"]/g, (char) => `&#${char.charCodeAt(0)};`);

/** RSS 2.0 feed of the blog, for feed readers */
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const blogUrl = new URL('/blog', site).href;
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
    <title>Blog d'Anass Asrir</title>
    <link>${blogUrl}</link>
    <description>Retours d'expérience en ingénierie qualité, automatisation E2E et CI/CD.</description>
    <language>fr-FR</language>
    <atom:link href="${new URL('/blog/rss.xml', site).href}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
