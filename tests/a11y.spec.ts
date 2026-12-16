import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PAGES } from './pages';

/** WCAG 2.1 A and AA rules; only serious and critical violations fail */
async function violations(page: Page, include?: string) {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);
  if (include) builder = builder.include(include);
  const { violations: found } = await builder.analyze();
  return found
    .filter(({ impact }) => impact === 'serious' || impact === 'critical')
    .map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`);
}

/** Waits for the entrance animations, which fade the content in */
async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
}

for (const { name, path } of PAGES) {
  test(`${name} has no serious accessibility violation`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    await settle(page);
    expect(await violations(page)).toEqual([]);
  });
}

test.describe('open windows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await settle(page);
  });

  test('the search palette', async ({ page }) => {
    await page.locator('#openCmdBtn').click();
    await expect(page.locator('#cmdPalette')).toHaveClass(/active/);
    expect(await violations(page, '#cmdPalette')).toEqual([]);
  });

  test('the contact form', async ({ page }) => {
    await page.locator('[data-open-contact]').first().click();
    await expect(page.locator('#contactModal')).toHaveClass(/show/);
    await page.waitForTimeout(400);
    expect(await violations(page, '#contactModal')).toEqual([]);
  });

  test('the QR window', async ({ page }) => {
    await page.locator('[data-open-qr]').first().click();
    await expect(page.locator('#qrModal')).toHaveClass(/active/);
    await page.waitForTimeout(400);
    expect(await violations(page, '#qrModal')).toEqual([]);
  });

  test('the chat panel', async ({ page }) => {
    await page.route('**/challenges.cloudflare.com/**', (route) => route.abort());
    await page.locator('[data-open-chat]').first().click();
    await expect(page.locator('#chatPanel')).toHaveClass(/show/);
    await page.waitForTimeout(400);
    expect(await violations(page, '#chatPanel')).toEqual([]);
  });

  test('the CV menu', async ({ page }) => {
    await page.locator('.cv-main-btn').click();
    await page.waitForTimeout(300);
    expect(await violations(page, '#cvMenuPopover')).toEqual([]);
  });
});

test('closed windows are out of the keyboard order', async ({ page }) => {
  await page.goto('/');
  for (const id of ['cmdPalette', 'contactModal', 'qrModal', 'chatPanel']) {
    await expect(page.locator(`#${id}`)).toHaveJSProperty('inert', true);
  }
});

test('a closed window gives the focus back to the button that opened it', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Keyboard journey');
  await page.goto('/about');
  const button = page.locator('[data-open-qr]').first();
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#qrModal')).toHaveClass(/active/);
  await expect
    .poll(() => page.evaluate(() => !!document.activeElement?.closest('#qrModal')))
    .toBe(true);
  for (let step = 0; step < 8; step++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#qrModal'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
});
