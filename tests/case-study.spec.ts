import { expect, test } from '@playwright/test';

test('the case study keeps the scroll position the reader chose', async ({ page }) => {
  await page.goto('/tms-case-study');
  for (const y of [1500, 4000, 8000]) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
  }
});

test('the case study table of contents stays visible below the navigation bar', async ({
  page,
}) => {
  await page.goto('/tms-case-study');
  await page.evaluate(() => window.scrollTo(0, 4000));
  const header = await page.locator('.site-header').boundingBox();
  const toc = await page.locator('#csTocNav').boundingBox();
  expect(toc!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
});
