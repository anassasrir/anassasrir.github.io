import { expect, test } from '@playwright/test';
import { cvVersions, pitch, sectionLinks, socialLinks } from '../src/data/home';
import { profile } from '../src/data/profile';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('name, title and pitch come from the data', async ({ page }) => {
  await expect(page.locator('h1 span')).toHaveText(profile.name.split(' '));
  await expect(page.locator('.hero-profession')).toHaveText(profile.title);
  await expect(page.locator('.hero-desc')).toHaveText(pitch);
});

test('every hub link leads to its page', async ({ page }) => {
  const bar = page.locator('.hero-actions-bar');
  for (const link of [...socialLinks, ...sectionLinks]) {
    const button = bar.locator(`a[href="${link.href}"]`);
    await expect(button).toHaveText(new RegExp(`^${link.label}`));
    await expect(button).toHaveAttribute('title', link.title);
  }
  await expect(bar.locator('a[target="_blank"]')).toHaveCount(socialLinks.length);
  // The blog is a section like the others: no article is pushed on the home page
  await expect(bar.locator('a[href^="/blog/"]')).toHaveCount(0);
  // The game stays online but is only found through the search
  await expect(page.locator('a[href="/catch-my-stack"]')).toHaveCount(0);
});

test('the CV menu opens on click and closes with Escape or a click outside', async ({ page }) => {
  const button = page.locator('#cvDropdownBtn');
  const menu = page.locator('#cvMenuPopover');

  await button.click({ position: { x: 20, y: 15 } });
  await expect(menu).toHaveClass(/is-open/);
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  for (const cv of cvVersions) {
    await expect(menu.locator(`a[download="${cv.file}"]`)).toHaveAttribute('href', `/${cv.file}`);
  }

  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveClass(/is-open/);
  await expect(button).toHaveAttribute('aria-expanded', 'false');

  await button.click({ position: { x: 20, y: 15 } });
  await page.locator('h1').click();
  await expect(menu).not.toHaveClass(/is-open/);
});

for (const cv of cvVersions) {
  test(`the ${cv.lang.toUpperCase()} badge downloads that version right away`, async ({ page }) => {
    const download = page.waitForEvent('download');
    await page.locator(`.cv-badge-lang[data-dl-lang="${cv.lang}"]`).click();
    expect((await download).suggestedFilename()).toBe(cv.file);
    await expect(page.locator('#cvMenuPopover')).not.toHaveClass(/is-open/);
    // The toast draws its own check mark: the message must not add another
    await expect(page.locator('#toast')).toHaveClass(/show/);
    await expect(page.locator('#toastMsg')).toHaveText(cv.toast);
  });
}
