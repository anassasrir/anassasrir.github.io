import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

const NAV = [
  { label: 'Parcours', path: '/about' },
  { label: 'Projets', path: '/projects' },
  { label: 'Formations', path: '/formations' },
  { label: 'Blog', path: '/blog' },
];

for (const entry of PAGES) {
  test(`${entry.name}: the header marks the current page only`, async ({ page }) => {
    await page.goto(entry.path);
    const header = page.locator('.site-header');
    // The language switch marks its own current language, apart from the pages
    const marks = header.locator('[aria-current]:not(.site-lang-option)');
    await expect(header).toBeVisible();
    // A page left out of the navigation marks nothing
    if ('nav' in entry && !entry.nav) {
      await expect(marks).toHaveCount(0);
      return;
    }
    // A sub-page (an article) marks its section instead of a page
    const section = 'section' in entry ? entry.section : undefined;
    const current = header.locator(
      section ? '[aria-current="true"]:not(.site-lang-option)' : '[aria-current="page"]',
    );
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute('href', section ?? entry.path);
    if (section) await expect(header.locator('[aria-current="page"]')).toHaveCount(0);
  });
}

test('the header links lead to every page', async ({ page }) => {
  await page.goto('/about');
  for (const { label, path } of NAV) {
    await page.locator('.site-nav').getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}(\\.html)?$`));
    await expect(page.locator('h1').first()).toBeVisible();
  }
  await page.locator('.site-brand').click();
  await expect(page).toHaveURL(/\/$/);
});

test('the home page is the link hub: its bar has no links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.site-header .site-brand')).toBeVisible();
  await expect(page.locator('.site-nav')).toHaveCount(0);
});

test('the header stays visible while scrolling', async ({ page }) => {
  await page.goto('/about');
  await page.mouse.wheel(0, 2000);
  await expect(page.locator('.site-header')).toBeInViewport();
});

test('the QR button opens the QR code from any page', async ({ page }) => {
  await page.goto('/projects');
  await page.locator('#openQrBtn').click();
  await expect(page.locator('#qrModal')).toHaveClass(/active/);
});

test('the QR window copies the address of the site', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Clipboard permissions are Chromium only');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/blog');
  await page.locator('#openQrBtn').click();
  await page.locator('#copyQrUrlBtn').click();
  await expect(page.locator('#toast')).toHaveClass(/show/);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'https://anassasrir.github.io/',
  );
  await page.keyboard.press('Escape');
  await expect(page.locator('#qrModal')).not.toHaveClass(/active/);
});

test.describe('search shortcut', () => {
  test.skip(({ isMobile }) => isMobile, 'no keyboard on touch screens: the badge is hidden');

  test('shows Ctrl K on Windows and Linux, and Ctrl+K opens the palette', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'userAgentData', { get: () => ({ platform: 'Windows' }) });
    });
    await page.goto('/about');
    await expect(page.locator('#openCmdBtn kbd')).toHaveText('Ctrl K', { useInnerText: true });
    await page.keyboard.press('Control+K');
    await expect(page.locator('#cmdPalette')).toHaveClass(/active/);
  });

  test('shows ⌘K on a Mac', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'userAgentData', { get: () => ({ platform: 'macOS' }) });
    });
    await page.goto('/about');
    await expect(page.locator('#openCmdBtn kbd')).toHaveText('⌘K', { useInnerText: true });
    await expect(page.locator('#openCmdBtn')).toHaveAccessibleName('Recherche ⌘K');
  });
});
