import { expect, test } from '@playwright/test';
import { courses, playlist, playlistTotal } from '../src/data/formations';

const catalog = (page: import('@playwright/test').Page) => page.locator('#formationsCatalogView');
const course = (page: import('@playwright/test').Page) => page.locator('#coursePlaylistView');

test('the catalogue figures are computed from the data', async ({ page }) => {
  await page.goto('/formations');
  const stats = page.locator('.catalog-stats-bar');
  await expect(stats).toContainText(`${courses.length} Référencées`);
  await expect(stats).toContainText(`${playlist.length} Vidéos complètes`);
  await expect(stats).toContainText(`+${playlistTotal()} de contenu`);
  await expect(page.locator('.formation-card')).toHaveCount(courses.length);
  await expect(page.locator('.formation-card-duration').first()).toHaveText(
    `${playlist.length} Vidéos • +${playlistTotal(playlist, 'spaced')}`,
  );
});

test('the course plays the chosen video and moves through the playlist', async ({ page }) => {
  await page.goto('/formations');
  await page.locator('[data-open-course]').click();
  await expect(course(page)).toBeVisible();
  await expect(page.locator('#activeVideoTitle')).toHaveText(playlist[0].title);
  await expect(page.locator('#prevVideoBtn')).toBeDisabled();

  await page.locator('#nextVideoBtn').click();
  await expect(page.locator('#activeVideoModulePill')).toHaveText(
    `MODULE ${playlist[1].num} / ${playlist.length}`,
  );
  await expect(page.locator('#mainPlaylistPlayer')).toHaveAttribute(
    'src',
    new RegExp(`/embed/${playlist[1].id}\\?`),
  );
  await expect(page).toHaveURL(/#framework-tests-automatises&v=2$/);

  const last = page.locator('.yt-queue-item').last();
  await last.click();
  await expect(last).toHaveClass(/is-active/);
  await expect(last.locator('.yt-queue-idx')).toHaveText('▶ EN LECTURE');
  await expect(page.locator('#nextVideoBtn')).toBeDisabled();
});

test('a course link opens the right video', async ({ page }) => {
  await page.goto('/formations#framework-tests-automatises&v=3');
  await expect(course(page)).toBeVisible();
  await expect(page.locator('#activeVideoTitle')).toHaveText(playlist[2].title);
});

test('Back leaves the page in one step', async ({ page }) => {
  await page.goto('/projects');
  await page.goto('/formations');
  await page.goBack();
  await expect(page).toHaveURL(/\/projects$/);
});

test('Back from the course returns to the catalogue', async ({ page }) => {
  await page.goto('/formations');
  await page.locator('[data-open-course]').click();
  await expect(course(page)).toBeVisible();

  await page.goBack();
  await expect(catalog(page)).toBeVisible();
  await expect(course(page)).toBeHidden();
  await expect(page.locator('#mainPlaylistPlayer')).not.toHaveAttribute('src');

  await page.goForward();
  await expect(course(page)).toBeVisible();
});
