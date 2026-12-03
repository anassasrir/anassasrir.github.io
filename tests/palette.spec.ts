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
