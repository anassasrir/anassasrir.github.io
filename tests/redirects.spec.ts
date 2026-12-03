import { expect, test } from '@playwright/test';

/** Legacy short URLs (printed on CVs, shared on LinkedIn) must keep working. */
const REDIRECTS = {
  '/parcours': '/about',
  '/projets': '/projects',
  '/tms': '/blog/cockpit-qualite-e2e-plateforme-tms',
  '/case-study': '/blog/cockpit-qualite-e2e-plateforme-tms',
  // The TMS case study became the first blog article
  '/tms-case-study': '/blog/cockpit-qualite-e2e-plateforme-tms',
} as const;

for (const [from, to] of Object.entries(REDIRECTS)) {
  test(`${from} redirects to ${to}`, async ({ page }) => {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to}(\\.html)?$`));
    await expect(page.locator('h1').first()).toBeVisible();
  });
}
