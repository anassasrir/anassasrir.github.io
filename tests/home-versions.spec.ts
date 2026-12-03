import { expect, test } from '@playwright/test';
import { featuredProjectIds, pillars, pitch, sectionLinks, socialLinks } from '../src/data/home';
import { profile } from '../src/data/profile';
import { projects } from '../src/data/projects';

// Two home pages under review: kept out of search engines and linked from nowhere
for (const path of ['/home-1', '/home-2']) {
  test.describe(path, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('is not indexed and keeps the current pitch', async ({ page }) => {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
      await expect(page.locator('h1')).toHaveText(profile.name);
      await expect(page.getByText(pitch)).toBeVisible();
    });

    test('offers to get in touch and to download the CV', async ({ page }) => {
      await page.locator('main [data-open-contact]').first().click();
      await expect(page.locator('#contactModal')).toHaveClass(/show/);
      await page.keyboard.press('Escape');
      await expect(page.locator('#cvDropdownBtn')).toBeVisible();
      for (const { href } of socialLinks) {
        await expect(page.locator(`main a[href="${href}"]`).first()).toHaveAttribute(
          'target',
          '_blank',
        );
      }
    });
  });
}

test('/home-1 is a full landing page', async ({ page }) => {
  await page.goto('/home-1');
  await expect(page.locator('.site-nav')).toBeVisible();
  await expect(page.locator('[data-dynamic-years]')).toHaveText(/^\d+\+$/);
  await expect(page.locator('.landing-pillar h3')).toHaveText(pillars.map(({ title }) => title));
  await expect(page.locator('.landing-post h3 a')).toHaveAttribute('href', /^\/blog\//);
  const titles = featuredProjectIds.map((id) => projects.find((p) => p.id === id)!.title);
  await expect(page.locator('.landing-project h3')).toHaveText(titles);
});

test('/home-2 is a hub that fits on one screen', async ({ page }) => {
  await page.goto('/home-2');
  await expect(page.locator('.site-nav')).toHaveCount(0);
  for (const { href, label } of sectionLinks) {
    await expect(page.locator(`.hub-nav a[href="${href}"]`)).toHaveText(label);
  }
  const card = await page.locator('.hub-card').boundingBox();
  expect(card!.y + card!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
});

test('no page links to the versions under review', async ({ page }) => {
  for (const path of ['/', '/about', '/projects', '/blog']) {
    await page.goto(path);
    await expect(page.locator('a[href^="/home-"]')).toHaveCount(0);
  }
});
