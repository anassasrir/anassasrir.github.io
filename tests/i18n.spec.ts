import { expect, test } from '@playwright/test';
import { pitch, sectionLinks } from '../src/data/home';
import { ui } from '../src/i18n/ui';

const en = ui.en;

test.describe('English home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en');
  });

  test('is in English and stays out of search engines until the site is translated', async ({
    page,
  }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(en.home.title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.locator('.hub-pitch')).toHaveText(pitch.en);
    await expect(page.locator('.hub-ctas [data-open-contact]')).toHaveText(en.home.contact);
    await expect(page.locator('.site-brand')).toHaveAttribute('href', '/en');
  });

  test('links to the French pages that are not translated yet', async ({ page }) => {
    for (const { href, label } of sectionLinks) {
      await expect(page.locator(`.hub-nav a[href="${href}"]`)).toHaveText(label.en);
    }
  });

  test('the contact form speaks English', async ({ page }) => {
    await page.locator('#openContactBtn').click();
    await expect(page.locator('#contactModalTitle')).toHaveText(en.contact.title);
    await page.locator('#submitContactBtn').click();
    await expect(page.locator('#emailError')).toHaveText('Please enter a valid email address.');
  });

  test('the search palette speaks English', async ({ page }) => {
    await page.locator('#openCmdBtn').click();
    const input = page.locator('#cmdSearchInput');
    await expect(input).toHaveAttribute('placeholder', en.palette.placeholder);
    await input.fill('zzzz');
    await expect(page.locator('.cmd-empty')).toContainText('No results for');
  });
});

test('French pages have no English marks', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');
  // No link leads to the English version before it is published
  await expect(page.locator('a[href^="/en"]')).toHaveCount(0);
});
