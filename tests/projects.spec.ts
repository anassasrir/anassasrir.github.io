import { expect, test } from '@playwright/test';
import { projectCategories, projects } from '../src/data/projects';

test.beforeEach(async ({ page }) => {
  await page.goto('/projects');
});

test('every project has its card, with counts taken from the data', async ({ page }) => {
  await expect(page.locator('main .link-card')).toHaveCount(projects.length);
  await expect(page.locator('[data-filter="all"] .filter-count')).toHaveText(
    String(projects.length),
  );
  for (const { kind } of projectCategories) {
    const count = projects.filter((project) => project.kind === kind).length;
    await expect(page.locator(`[data-filter="${kind}"] .filter-count`)).toHaveText(String(count));
    await expect(page.locator(`#section-${kind} .link-card`)).toHaveCount(count);
  }
});

test('external projects open in a new tab, pages of the site do not', async ({ page }) => {
  for (const { url } of projects) {
    const card = page.locator(`main a.link-card[href="${url}"]`);
    if (/^https?:/.test(url)) {
      await expect(card).toHaveAttribute('target', '_blank');
      await expect(card).toHaveAttribute('rel', 'noopener noreferrer');
    } else {
      await expect(card).not.toHaveAttribute('target');
    }
  }
});

test('the filter shows one category, then all of them again', async ({ page }) => {
  await page.locator('[data-filter="dev"]').click();
  await expect(page.locator('[data-filter="dev"]')).toHaveClass(/active/);
  await expect(page.locator('#section-dev')).toBeVisible();
  await expect(page.locator('#section-qa')).toBeHidden();
  await expect(page.locator('#section-video')).toBeHidden();

  await page.locator('[data-filter="all"]').click();
  for (const { kind } of projectCategories) {
    await expect(page.locator(`#section-${kind}`)).toBeVisible();
  }
});

test('the filter stays visible below the navigation bar while scrolling', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, 800));
  const header = await page.locator('.site-header').boundingBox();
  const filter = await page.locator('.category-filter-nav').boundingBox();
  expect(filter!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
});
