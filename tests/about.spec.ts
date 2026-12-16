import { expect, test } from '@playwright/test';
import { certifications, keyFigures, skillFamilies } from '../src/data/about';
import { experiences, monthYear } from '../src/data/experiences';
import { tools } from '../src/data/tools';

test.beforeEach(async ({ page }) => {
  await page.goto('/about');
});

test('every job is shown from the data, most recent first', async ({ page }) => {
  const cards = page.locator('.timeline-card');
  await expect(cards).toHaveCount(experiences.length);

  for (const [index, job] of experiences.entries()) {
    const card = cards.nth(index);
    await expect(card).toHaveAttribute('id', job.id);
    await expect(card.locator('.timeline-role')).toHaveText(job.role.fr);
    await expect(card.locator('.timeline-period')).toContainText(monthYear(job.start));
    await expect(card.locator('.timeline-bullets li')).toHaveCount(job.bullets.fr.length);
  }
});

test('bullets keep their bold and code parts', async ({ page }) => {
  const anatec = page.locator('#anatec');
  await expect(
    anatec.locator('strong', { hasText: 'Suite de tests de 6 à 8 h ramenée à quelques minutes' }),
  ).toBeVisible();
  await expect(anatec.locator('code', { hasText: '.or()' })).toBeVisible();
  await expect(anatec.locator('.timeline-bullets')).not.toContainText('**');
  await expect(anatec.locator('a[href="/blog/cockpit-qualite-e2e-plateforme-tms"]')).toBeVisible();
});

test('key figures, certifications and skills come from the data', async ({ page }) => {
  await expect(page.locator('.bento-card')).toHaveCount(keyFigures.length + 1);
  await expect(page.locator('.cert-pill:not(a)')).toHaveCount(certifications.length);
  await expect(page.locator('.sh-family-card')).toHaveCount(skillFamilies.length);
  await expect(page.locator('.bento-val').first()).toHaveText(/^\d+\+$/);
});

test('a year scrolls to its job and highlights it', async ({ page }) => {
  await page.locator('.timeline-year-chip[data-target="raja"]').click();
  await expect(page.locator('.timeline-item[data-id="raja"]')).toHaveClass(/is-spotlighted/);
  await expect(page.locator('#raja')).toBeInViewport();
});

test('the job being read is highlighted while scrolling', async ({ page }) => {
  const last = experiences.at(-1)!.id;
  // Top of the last job at 30% of the screen, just above the reading line (42%)
  await page.evaluate((id) => {
    const top = document.getElementById(id)!.getBoundingClientRect().top;
    window.scrollBy({ top: top - window.innerHeight * 0.3, behavior: 'instant' });
  }, last);
  await expect(page.locator('.timeline-item.is-active')).toHaveAttribute('data-id', last);
});

test('each job lists its main tools with their official logos', async ({ page }) => {
  for (const job of experiences) {
    const tags = page.locator(`#${job.id} .timeline-stack li`);
    await expect(tags).toHaveText(job.stack.map((id) => tools[id].name));
    for (const image of await tags.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});
