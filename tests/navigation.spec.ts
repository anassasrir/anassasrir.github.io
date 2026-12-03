import { expect, test } from '@playwright/test';
import { PAGES } from './pages';

const NAV = [
  { label: 'Parcours', path: '/about' },
  { label: 'Projets', path: '/projects' },
  { label: 'Formations', path: '/formations' },
  { label: 'Case Study', path: '/tms-case-study' },
  { label: 'Catch My Stack', path: '/catch-my-stack' },
];

for (const { name, path } of PAGES) {
  test(`${name}: the header marks the current page only`, async ({ page }) => {
    await page.goto(path);
    const header = page.locator('.site-header');
    await expect(header).toBeVisible();
    const current = header.locator('[aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute('href', path);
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
