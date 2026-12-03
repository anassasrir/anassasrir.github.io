/**
 * Every public page of the site, used by smoke and visual tests.
 * A sub-page names its section; a page left out of the navigation says so.
 */
export const PAGES = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'projects', path: '/projects' },
  { name: 'formations', path: '/formations' },
  { name: 'blog', path: '/blog' },
  { name: 'blog-article', path: '/blog/cockpit-qualite-e2e-plateforme-tms', section: '/blog' },
  { name: 'catch-my-stack', path: '/catch-my-stack', nav: false },
] as const satisfies readonly { name: string; path: string; section?: string; nav?: boolean }[];
