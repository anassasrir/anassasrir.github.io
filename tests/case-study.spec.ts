import { expect, test } from '@playwright/test';
import {
  chapters,
  gains,
  integrations,
  keyFigures,
  showcases,
  twoDigits,
} from '../src/data/case-study';

test.beforeEach(async ({ page }) => {
  await page.goto('/tms-case-study');
});

test('chapters, table of contents and figures come from the data', async ({ page }) => {
  const sections = page.locator('.cs-section');
  await expect(sections).toHaveCount(chapters.length);
  for (const [index, chapter] of chapters.entries()) {
    await expect(sections.nth(index)).toHaveAttribute('id', chapter.id);
    await expect(sections.nth(index).locator('.cs-section-num')).toHaveText(
      `Chapitre ${twoDigits(index)}`,
    );
    await expect(sections.nth(index).locator('h2')).toHaveText(chapter.title);
    await expect(page.locator(`.cs-toc-link[href="#${chapter.id}"]`)).toContainText(chapter.toc);
  }
  await expect(page.locator('.cs-kpi-value')).toHaveText(keyFigures.map((figure) => figure.value));
  await expect(page.locator('.cs-tool-title')).toHaveText(integrations.map((tool) => tool.title));
  await expect(page.locator('.cs-table tbody tr')).toHaveCount(gains.length);
});

test('every showcase plays its own video', async ({ page }) => {
  const items = page.locator('.cs-showcase-item');
  await expect(items).toHaveCount(showcases.length);
  for (const [index, showcase] of showcases.entries()) {
    const item = items.nth(index);
    await expect(item).toHaveAttribute('id', `video-${twoDigits(index)}`);
    await expect(item.locator('source')).toHaveAttribute(
      'src',
      `/showcase_videos/${showcase.video}`,
    );
    await expect(item.locator('.cs-showcase-heading')).toHaveText(showcase.title);
  }
  // Bold and code parts are rendered, not shown as markers
  await expect(page.locator('.cs-showcases-container')).not.toContainText('**');
  await expect(page.locator('#video-04 code', { hasText: 'ScenarioSignature' })).toBeVisible();
});

test('the table of contents follows the chapter being read', async ({ page }) => {
  await expect(page.locator('.cs-toc-link.active')).toHaveAttribute('href', '#contexte');
  await page.locator('#gains-synthese').scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 50);
  await expect(page.locator('.cs-toc-link.active')).toHaveAttribute('href', '#gains-synthese');
  await expect(page.locator('.cs-toc-link.active')).toHaveCount(1);
});

test('the case study keeps the scroll position the reader chose', async ({ page }) => {
  for (const y of [1500, 4000, 8000]) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
  }
});

test('the case study table of contents stays visible below the navigation bar', async ({
  page,
}) => {
  await page.evaluate(() => window.scrollTo(0, 4000));
  const header = await page.locator('.site-header').boundingBox();
  const toc = await page.locator('#csTocNav').boundingBox();
  expect(toc!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
});

test('a code sample is copied with a confirmation', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Clipboard permissions are Chromium only');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const button = page.locator('.cs-code-copy-btn').first();
  await button.click();
  await expect(button).toHaveText('Copié !');
  await expect(button).toHaveClass(/is-copied/);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    'export const configurePage',
  );
  await expect(button).toHaveText('Copier', { timeout: 4000 });
});
