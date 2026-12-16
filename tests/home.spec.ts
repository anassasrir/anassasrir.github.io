import { expect, test } from '@playwright/test';
import { cvVersions, pitch, sectionLinks, socialLinks } from '../src/data/home';
import { profile } from '../src/data/profile';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('name, title and pitch come from the data', async ({ page }) => {
  await expect(page.locator('h1')).toHaveText(profile.name);
  await expect(page.locator('.hub-title')).toHaveText(profile.title);
  await expect(page.locator('.hub-pitch')).toHaveText(pitch.fr);
});

test('contact and CV come first, then the sections and the networks', async ({ page }) => {
  await page.locator('.hub-ctas [data-open-contact]').click();
  await expect(page.locator('#contactModal')).toHaveClass(/show/);

  for (const { href, label, title } of sectionLinks) {
    const link = page.locator(`.hub-nav a[href="${href}"]`);
    await expect(link).toHaveText(label.fr);
    await expect(link).toHaveAttribute('title', title.fr);
  }
  for (const { href, label } of socialLinks) {
    const link = page.locator(`.hub-socials a[href="${href}"]`);
    await expect(link).toHaveAttribute('aria-label', label);
    await expect(link).toHaveAttribute('target', '_blank');
  }
  // The blog is a section like the others: no article is pushed on the home page
  await expect(page.locator('main a[href^="/blog/"]')).toHaveCount(0);
  // The game stays online but is only found through the search
  await expect(page.locator('a[href="/catch-my-stack"]')).toHaveCount(0);
});

test('the hub fits on one screen', async ({ page }) => {
  const card = await page.locator('.hub-card').boundingBox();
  expect(card!.y + card!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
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
  // Below the button, never under the open menu whatever the fonts
  await page.locator('footer').click();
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
    await expect(page.locator('#toastMsg')).toHaveText(cv.toast.fr);
  });
}
