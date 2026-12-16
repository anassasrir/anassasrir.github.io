import { expect, test } from '@playwright/test';
import { tools } from '../src/data/tools';

const ARTICLE = '/blog/cockpit-qualite-e2e-plateforme-tms';

test.describe('blog index', () => {
  test('lists the article with its date, reading time and cover', async ({ page }) => {
    await page.goto('/blog');
    const card = page.locator('.post-card').filter({ has: page.locator(`a[href="${ARTICLE}"]`) });
    await expect(card).toHaveCount(1);
    await expect(card.locator('time')).toHaveAttribute('datetime', '2026-11-27');
    await expect(card.locator('.post-card-meta')).toContainText(/\d+ min de lecture/);
    expect(await card.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(
      1920,
    );

    // The whole card leads to the article
    await card.click();
    await expect(page).toHaveURL(new RegExp(`${ARTICLE}(\\.html)?$`));
  });

  test('publishes an RSS feed of the articles', async ({ page, request }) => {
    await page.goto('/blog');
    await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute(
      'href',
      '/blog/rss.xml',
    );
    const feed = await (await request.get('/blog/rss.xml')).text();
    expect(feed).toContain('<rss version="2.0"');
    expect(feed).toContain(`<link>https://anassasrir.github.io${ARTICLE}</link>`);
  });
});

test.describe('blog article', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ARTICLE);
  });

  test('has a single headline, an author, a date and a reading time', async ({ page }) => {
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(
      'Concevoir une plateforme TMS et un cockpit qualité E2E',
    );
    await expect(page.locator('.article-author')).toHaveAttribute('rel', 'author');
    await expect(page.locator('.article-meta time').first()).toHaveAttribute(
      'datetime',
      '2026-11-27',
    );
    await expect(page.locator('.article-meta')).toContainText(/\d+ min de lecture/);
    await expect(page.locator('.article-breadcrumb a')).toHaveAttribute('href', '/blog');
  });

  test('describes itself to search engines and link previews', async ({ page }) => {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://anassasrir.github.io${ARTICLE}`,
    );
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\.jpg$/);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description!.length).toBeLessThanOrEqual(160);

    const jsonLd = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(jsonLd).toMatchObject({
      '@type': 'BlogPosting',
      headline: await page.locator('h1').textContent(),
      author: { name: 'Anass Asrir' },
      datePublished: '2026-11-27T00:00:00.000Z',
    });
  });

  test('the table of contents links to every chapter', async ({ page }) => {
    const links = page.locator('.article-toc a');
    const chapters = page.locator('.article-body > h2');
    await expect(links).toHaveCount(await chapters.count());
    for (const [index, link] of (await links.all()).entries()) {
      await expect(chapters.nth(index)).toHaveAttribute(
        'id',
        decodeURIComponent((await link.getAttribute('href'))!.slice(1)),
      );
      await expect(link).toHaveText((await chapters.nth(index).textContent())!);
    }
  });

  test('every demo shows its poster and loads nothing before it is on screen', async ({
    page,
    request,
  }) => {
    const videos = page.locator('.demo video');
    await expect(videos).toHaveCount(8);
    for (const video of await videos.all()) {
      await expect(video).toHaveAttribute('preload', 'none');
      for (const url of [
        await video.getAttribute('poster'),
        await video.locator('source').getAttribute('src'),
      ]) {
        expect((await request.head(url!)).status(), url!).toBe(200);
      }
    }
    const loaded = await page.evaluate(
      () =>
        performance.getEntriesByType('resource').filter(({ name }) => name.endsWith('.webm'))
          .length,
    );
    expect(loaded).toBe(0);
  });

  test('a demo plays while it is on screen and pauses when it leaves', async ({ page }) => {
    const video = page.locator('.demo video').first();
    const paused = () => video.evaluate((element: HTMLVideoElement) => element.paused);
    await video.scrollIntoViewIfNeeded();
    await expect.poll(paused).toBe(false);
    await page.locator('footer.page-footer').scrollIntoViewIfNeeded();
    await expect.poll(paused).toBe(true);
  });

  test('demos never start on their own when less motion is asked', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    const video = page.locator('.demo video').first();
    await video.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);
  });

  test('tools are shown with their official logos', async ({ page }) => {
    const logos = page.locator('.tool-logos img');
    expect(await logos.count()).toBeGreaterThan(10);
    const names = Object.values(tools).map((tool) => tool.name);
    for (const logo of await logos.all()) {
      expect(names).toContain(await logo.getAttribute('alt'));
      // Loaded lazily: wait for it once it is in view
      await logo.scrollIntoViewIfNeeded();
      await expect
        .poll(() => logo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
        .toBeGreaterThan(0);
    }
  });

  test('code samples are highlighted and copied with a confirmation', async ({
    page,
    context,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Clipboard permissions are Chromium only');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const block = page.locator('.code-block').first();
    await expect(block.locator('pre.astro-code')).toBeVisible();
    const button = block.locator('.code-block-copy');
    await button.click();
    await expect(button).toHaveText('Copié !');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      'export const configurePage',
    );
    await expect(button).toHaveText('Copier', { timeout: 4000 });
  });

  test('the share button copies the address of the article', async ({
    page,
    context,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Clipboard permissions are Chromium only');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.locator('.share-copy').first().click();
    await expect(page.locator('#toast')).toHaveClass(/show/);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      `https://anassasrir.github.io${ARTICLE}`,
    );
    await expect(page.locator('.share-link[href*="linkedin.com"]').first()).toHaveAttribute(
      'href',
      new RegExp(encodeURIComponent(`https://anassasrir.github.io${ARTICLE}`)),
    );
  });

  test('the reading progress follows the scroll', async ({ page }) => {
    const bar = page.locator('#readingProgress');
    const progress = () => bar.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(await progress()).toBe(0);
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
    );
    await expect.poll(progress).toBe(1);
  });

  test('the author card opens the contact form', async ({ page }) => {
    await page.locator('.article-author-card [data-open-contact]').click();
    await expect(page.locator('#contactModal')).toHaveClass(/show/);
  });
});
