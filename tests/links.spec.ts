import { expect, test, type Page } from '@playwright/test';
import { PAGES } from './pages';

/** Every link of a page, as absolute addresses */
async function linksOf(page: Page, path: string) {
  await page.goto(path);
  return page
    .locator('a[href]')
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
}

// Links do not depend on the screen size: one project is enough
test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, 'Same links on every screen');
});

test('every link to the site leads to an existing page or anchor', async ({ page, baseURL }) => {
  const origin = new URL(baseURL ?? '').origin;
  const checked = new Map<string, number>();

  for (const { path } of PAGES) {
    for (const href of await linksOf(page, path)) {
      const url = new URL(href);
      if (url.origin !== origin) continue;

      const address = url.origin + url.pathname;
      if (!checked.has(address)) {
        const response = await page.request.get(address);
        checked.set(address, response.status());
      }
      expect(checked.get(address), `${href} on ${path}`).toBeLessThan(400);

      // An anchor must name an element of its page (#chat opens the panel, it is no element)
      if (url.hash.length > 1 && url.hash !== '#chat') {
        const id = decodeURIComponent(url.hash.slice(1));
        const html = await (await page.request.get(address)).text();
        expect(html, `${href} on ${path}`).toContain(`id="${id}"`);
      }
    }
  }
});

test('no link to another site is broken', async ({ page, baseURL }) => {
  test.setTimeout(180_000);
  const origin = new URL(baseURL ?? '').origin;
  const external = new Map<string, string>();
  for (const { path } of PAGES) {
    for (const href of await linksOf(page, path)) {
      const url = new URL(href);
      if (!/^https?:$/.test(url.protocol) || url.origin === origin) continue;
      url.hash = '';
      if (!external.has(url.href)) external.set(url.href, path);
    }
  }
  // GitHub, LinkedIn, YouTube, the projects…: the check would pass empty if links were missed
  expect(external.size).toBeGreaterThan(10);

  const broken: string[] = [];
  for (const [href, path] of external) {
    try {
      const response = await page.request.get(href, { timeout: 20_000, maxRedirects: 10 });
      // Only a page that is gone fails: sites often refuse robots (403, 429, 999) or fail for a while
      if ([404, 410].includes(response.status()))
        broken.push(`${response.status()} ${href} (${path})`);
    } catch {
      test.info().annotations.push({ type: 'unreachable', description: `${href} (${path})` });
    }
  }
  expect(broken).toEqual([]);
});
