// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anassasrir.github.io',
  // /about is built as about.html (not about/index.html), like the original site:
  // relative asset links such as href="style.css" keep resolving from the root
  build: { format: 'file' },
  trailingSlash: 'never',
  redirects: {
    '/parcours': '/about',
    '/projets': '/projects',
    '/tms': '/tms-case-study',
    '/case-study': '/tms-case-study',
  },
});
