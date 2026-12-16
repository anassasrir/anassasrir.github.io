import { expect, test } from '@playwright/test';
import { profile } from '../src/data/profile';
import { PAGES } from './pages';

const SITE = 'https://anassasrir.github.io';

// Files and tags do not depend on the screen size: one project is enough
test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, 'Same on every screen');
});

test('the sitemap lists every page with its other language, and no redirect', async ({
  request,
}) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  expect(index).toContain(`${SITE}/sitemap-0.xml`);
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  expect(urls.sort()).toEqual(PAGES.map(({ path }) => SITE + (path === '/' ? '/' : path)).sort());
  expect(sitemap).toContain(`hreflang="en-US" href="${SITE}/en/about"`);
});

test('robots.txt lets search engines in and points to the sitemap', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Allow: /');
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
});

test('a missing page says so, in French or in English under /en', async ({ page }) => {
  const response = await page.goto('/cette-page-nexiste-pas');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page introuvable');
  await expect(page.locator('meta[name="robots"][content="noindex"]').first()).toBeAttached();

  await page.goto('/en/this-page-does-not-exist');
  await expect(page.locator('h1')).toHaveText('Page not found');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.not-found-links a').first()).toHaveAttribute('href', '/en');
});

test('the home page describes Anass for search engines (schema.org Person)', async ({ page }) => {
  for (const path of ['/', '/en']) {
    await page.goto(path);
    const data = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}',
    );
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe(profile.name);
    expect(data.jobTitle).toBe(profile.title);
    expect(data.sameAs).toEqual(Object.values(profile.socials));
  }
});

test('every page has its own link preview, which loads', async ({ page, request }) => {
  const images = new Set<string>();
  for (const { path } of PAGES) {
    await page.goto(path);
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image, path).toMatch(new RegExp(`^${SITE}/`));
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /.+/);
    const response = await request.get(image!.replace(SITE, ''));
    expect(response.status(), image!).toBe(200);
    images.add(image!);
  }
  // One per page and language; the article shares its cover in both languages
  expect(images.size).toBe(PAGES.length - 1);
});
