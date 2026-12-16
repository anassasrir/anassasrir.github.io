import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

/**
 * Visual baselines of the current site. Every page ported to Astro must match
 * these screenshots, so a migration step cannot silently change the design.
 * Regenerate on purpose only: pnpm test:update
 */
for (const { name, path } of PAGES) {
  test(`${name} matches the baseline`, async ({ page }) => {
    // Footer year and "years of experience" are computed from today's date
    await page.clock.setFixedTime(new Date('2026-12-01T10:00:00'));
    // The demos of the article stay on their poster instead of playing while on screen
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = () => Promise.resolve();
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: true,
      // Moving or random content: Stack Hunter positions, video frames
      mask: [page.locator('#shArena'), page.locator('video')],
    });
  });
}
