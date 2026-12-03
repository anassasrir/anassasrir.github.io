import { expect, test } from '@playwright/test';

// Never reach the real form service from the tests
test.beforeEach(async ({ page }) => {
  await page.route('https://api.web3forms.com/submit', (route) =>
    route.fulfill({ json: { success: true, message: 'Email sent' } }),
  );
  await page.route('**/api/contact', (route) => route.fulfill({ status: 204 }));
});

const modal = (page: import('@playwright/test').Page) => page.locator('#contactModal');

test('the home button opens the form, which checks the required fields', async ({ page }) => {
  await page.goto('/');
  await page.locator('#openContactBtn').click();
  await expect(modal(page)).toHaveClass(/show/);
  await expect(modal(page)).toHaveAttribute('aria-hidden', 'false');

  await page.locator('#submitContactBtn').click();
  await expect(page.locator('#nameError')).not.toBeEmpty();
  await expect(page.locator('#emailError')).not.toBeEmpty();
  await expect(page.locator('#messageError')).not.toBeEmpty();

  await page.keyboard.press('Escape');
  await expect(modal(page)).not.toHaveClass(/show/);
});

test('the form is on every page, opened from the search palette', async ({ page }) => {
  await page.goto('/projects');
  await expect(modal(page)).toHaveCount(1);
  await page.locator('#openCmdBtn').click();
  await page.locator('#cmdSearchInput').fill('envoyer un message');
  await page.keyboard.press('Enter');
  await expect(modal(page)).toHaveClass(/show/);
});

test('a valid message is sent and confirmed', async ({ page }) => {
  await page.goto('/');
  await page.locator('#openContactBtn').click();
  // The form moves the focus to its first field once open: wait for it before typing
  await expect(page.locator('#contactName')).toBeFocused();
  await page.locator('#contactName').fill('Test');
  await page.locator('#contactEmail').fill('test@example.com');
  await page.locator('#contactMessage').fill('Bonjour, ceci est un test.');
  await page.locator('#submitContactBtn').click();
  await expect(page.locator('#contactSuccessState')).toBeVisible();
  await expect(page.locator('#contactForm')).toBeHidden();
});

test('a refused message shows the reason as text and offers to send it by email', async ({
  page,
}) => {
  await page.route('https://api.web3forms.com/submit', (route) =>
    route.fulfill({
      status: 400,
      json: { success: false, message: '<img src=x onerror=alert(1)>' },
    }),
  );
  await page.goto('/');
  await page.locator('#openContactBtn').click();
  await expect(page.locator('#contactName')).toBeFocused();
  await page.locator('#contactName').fill('Test');
  await page.locator('#contactEmail').fill('test@example.com');
  await page.locator('#contactMessage').fill('Bonjour, ceci est un test.');
  await page.locator('#submitContactBtn').click();

  const alert = page.locator('#contactFormError');
  await expect(alert).toBeVisible();
  await expect(alert).toContainText('<img src=x onerror=alert(1)>');
  await expect(alert.locator('img')).toHaveCount(0);
  await expect(alert.locator('a')).toHaveAttribute('href', /^mailto:/);
  await expect(page.locator('#contactForm')).toBeVisible();
});
