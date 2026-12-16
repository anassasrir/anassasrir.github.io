// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anassasrir.github.io',
  // /about is built as about.html (not about/index.html), like the original site.
  // Assets are linked from the root (/style.css, /icons/…) so nested pages such as /blog/… find them
  build: { format: 'file' },
  trailingSlash: 'never',
  // French at the root, English under /en
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/parcours': '/about',
    '/projets': '/projects',
    '/tms': '/blog/cockpit-qualite-e2e-plateforme-tms',
    '/case-study': '/blog/cockpit-qualite-e2e-plateforme-tms',
    // The TMS case study became the first blog article
    '/tms-case-study': '/blog/cockpit-qualite-e2e-plateforme-tms',
  },
  integrations: [
    mdx(),
    // Every page with its other language (hreflang), but not the redirects nor the 404 page
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } },
      filter: (page) =>
        !/\/(parcours|projets|tms|case-study|tms-case-study|404)(\.html)?$/.test(
          new URL(page).pathname,
        ),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
