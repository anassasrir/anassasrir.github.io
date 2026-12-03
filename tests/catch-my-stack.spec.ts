import { expect, test } from '@playwright/test';
import { stacks } from '../src/data/stacks';

// The logos keep moving, so events are sent to them directly instead of aiming the mouse
test.beforeEach(async ({ page }) => {
  await page.goto('/catch-my-stack');
});

test('hovering a stack shows where it was used', async ({ page }) => {
  const [first] = stacks;
  await page.locator(`.sh-item[data-id="${first.id}"]`).dispatchEvent('mouseenter');

  const popover = page.locator('#shPopover');
  await expect(popover).toHaveClass(/is-visible/);
  await expect(popover.locator('#shPopoverTitle')).toHaveText(first.name);
  await expect(popover.locator('.sh-popover-exp-item')).toHaveCount(first.experiences.length);
  await expect(popover.locator('.sh-exp-company').first()).toHaveText(
    first.experiences[0].label.fr,
  );
  await expect(popover.locator('#shPopoverLink')).toHaveAttribute('href', first.link);
});

test('a clicked stack is captured, and reset frees every stack', async ({ page }) => {
  const item = page.locator('.sh-item').first();
  await item.dispatchEvent('click');
  await expect(item).toHaveClass(/is-captured/);

  await page.locator('#shResetBtn').click();
  await expect(page.locator('.sh-item.is-captured')).toHaveCount(0);
  await expect(page.locator('#toastMsg')).toHaveText(/Arène réinitialisée/);
});

test('capturing every stack congratulates the visitor', async ({ page }) => {
  for (const item of await page.locator('.sh-item').all()) {
    await item.dispatchEvent('click');
  }
  await expect(page.locator('.sh-item.is-captured')).toHaveCount(stacks.length);
  await expect(page.locator('#toastMsg')).toHaveText(/toutes les stacks/);
});
