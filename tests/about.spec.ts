import { expect, test } from '@playwright/test';
import { certifications, keyFigures, skillFamilies } from '../src/data/about';
import { jobActivity, monthlyActivity } from '../src/data/activity';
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

test('the Anatec card shows its GitLab activity per month, the other jobs none', async ({
  page,
}) => {
  const months = jobActivity.anatec;
  const total = months.reduce((sum, { count }) => sum + count, 0);
  const activity = page.locator('#anatec .timeline-activity');
  await expect(activity.locator('.timeline-activity-bar')).toHaveCount(months.length);
  await expect(activity.locator('figcaption')).toHaveText(
    `Activité GitLab : ${new Intl.NumberFormat('fr').format(total)} contributions de janvier 2026 à novembre 2026`,
  );
  await expect(activity.locator('[role="img"]')).toHaveAttribute(
    'aria-label',
    /^Activité GitLab : /,
  );
  await expect(page.locator('.timeline-activity')).toHaveCount(1);
});

test('the activity keeps whole months only: a partial last month is left out', () => {
  expect(monthlyActivity({ '2026-01-31': 2, '2026-02-03': 5, '2026-02-10': 1 })).toEqual([
    { month: '2026-01', count: 2 },
  ]);
  expect(monthlyActivity({ '2026-01-02': 2, '2026-01-31': 3 })).toEqual([
    { month: '2026-01', count: 5 },
  ]);
});
