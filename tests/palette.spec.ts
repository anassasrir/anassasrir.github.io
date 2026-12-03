import { expect, test } from '@playwright/test';
import { searchIndex } from '../src/data/search-index';
import { PAGES } from './pages';

// The ⌘K palette works the same way on every page
for (const { name, path } of PAGES) {
  test(`${name}: the search button opens the palette with every entry`, async ({ page }) => {
    await page.goto(path);
    await page.locator('#openCmdBtn').click();
    await expect(page.locator('#cmdPalette')).toHaveClass(/active/);
    await expect(page.locator('#cmdResultsList .cmd-item')).toHaveCount(searchIndex.length);
    await page.keyboard.press('Escape');
    await expect(page.locator('#cmdPalette')).not.toHaveClass(/active/);
  });
}

test.describe('palette', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about');
    await page.locator('#openCmdBtn').click();
  });

  test('suggests searches when nothing matches', async ({ page }) => {
    await page.locator('#cmdSearchInput').fill('zzzz');
    await expect(page.locator('.cmd-empty')).toContainText('"zzzz"');
    await page.locator('.cmd-empty-suggestion', { hasText: 'cypress' }).click();
    await expect(page.locator('#cmdSearchInput')).toHaveValue('cypress');
    await expect(page.locator('#cmdResultsList .cmd-item').first()).toBeVisible();
  });

  test('the arrow keys follow the results in the order shown', async ({ page }) => {
    await page.locator('#cmdSearchInput').fill('cypress');
    const items = page.locator('#cmdResultsList .cmd-item');
    await expect(items.first()).toHaveClass(/selected/);
    await page.keyboard.press('ArrowDown');
    await expect(items.nth(1)).toHaveClass(/selected/);
    await expect(page.locator('#cmdResultsList .cmd-item.selected')).toHaveCount(1);
  });

  test('opens the QR window', async ({ page }) => {
    await page.locator('#cmdSearchInput').fill('qr code');
    await page.keyboard.press('Enter');
    await expect(page.locator('#cmdPalette')).not.toHaveClass(/active/);
    await expect(page.locator('#qrModal')).toHaveClass(/active/);
  });

  test('a job of the current page scrolls to it', async ({ page }) => {
    await page.locator('#cmdSearchInput').fill('capgemini');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#capgemini$/);
    await expect(page.locator('#capgemini')).toBeInViewport();
  });
});
