import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog articles: one MDX file per article in src/content/blog, its file name is the URL slug.
 * The English version of an article has the same file name in src/content/blog/en.
 */
const blog = defineCollection({
  loader: glob({ pattern: ['*.mdx', 'en/*.mdx'], base: './src/content/blog' }),
  schema: z.object({
    /** Headline: short enough to be shown whole in search results */
    title: z.string().max(70),
    /** Subtitle under the headline */
    subtitle: z.string(),
    /** Meta description and summary on the blog index */
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).min(1),
    cover: z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
      /** 1200×630 JPEG for link previews (tools/video-posters) */
      social: z.string(),
    }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
