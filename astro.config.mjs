// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anassasrir.github.io',
  // /about is built as about.html (not about/index.html), like the original site.
  // Assets are linked from the root (/style.css, /icons/…) so nested pages such as /blog/… find them
  build: { format: 'file' },
  trailingSlash: 'never',
  redirects: {
    '/parcours': '/about',
    '/projets': '/projects',
    '/tms': '/tms-case-study',
    '/case-study': '/tms-case-study',
  },
});
