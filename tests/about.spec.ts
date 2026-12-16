import { expect, test } from '@playwright/test';
import { certifications, keyFigures, skillFamilies } from '../src/data/about';
import { activityCalendar, jobActivity } from '../src/data/activity';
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

test('the Anatec card shows its GitLab activity as a contribution calendar, the other jobs none', async ({
  page,
}) => {
  const { weeks, total } = jobActivity.anatec;
  const days = weeks.flat().filter((day) => day !== null);
  const activity = page.locator('#anatec .timeline-activity');
  const cells = activity.locator('.activity-calendar .activity-day');
  await expect(cells).toHaveCount(days.length);
  // One column per week, Monday on the first row
  await expect(cells.first()).toHaveAttribute('title', /le 1er janvier 2026$/);
  await expect(activity.locator('[title="16 contributions le 30 janvier 2026"]')).toHaveCount(1);
  await expect(activity.locator('.activity-month')).toHaveText([
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.',
  ]);
  await expect(activity.locator('.activity-legend')).toHaveText('MoinsPlus');
  // Up to the last exported day
  const summary = `Activité GitLab : ${new Intl.NumberFormat('fr').format(total)} contributions de janvier 2026 au 3 décembre 2026`;
  await expect(activity.locator('figcaption')).toHaveText(summary);
  await expect(activity.locator('[role="img"]')).toHaveAttribute('aria-label', summary);
  await expect(page.locator('.timeline-activity')).toHaveCount(1);
});

test('the calendar starts on the Monday before the first month and levels days by quartile', () => {
  const { weeks, total, first, last } = activityCalendar({
    '2026-01-02': 1,
    '2026-01-05': 2,
    '2026-01-06': 3,
    '2026-01-07': 10,
  });
  expect([first, last, total]).toEqual(['2026-01-01', '2026-01-07', 16]);
  // 1 January 2026 is a Thursday: Monday to Wednesday are outside the period
  expect(weeks[0].slice(0, 3)).toEqual([null, null, null]);
  expect(weeks[0][3]).toEqual({ date: '2026-01-01', count: 0, level: 0 });
  expect(weeks[1].map((day) => day?.level ?? null)).toEqual([2, 3, 4, null, null, null, null]);
  expect(weeks[0][4]?.level).toBe(1);
});
