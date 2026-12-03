import { expect, test } from '@playwright/test';
import { experiences } from '../src/data/experiences';
import { playlist, playlistTotal } from '../src/data/formations';
import { searchIndex } from '../src/data/search-index';
import { stacks } from '../src/data/stacks';

// The legacy pages read their data from /portfolio-data.js, generated from src/data

test.describe('command palette', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('#openCmdBtn').click();
    await expect(page.locator('#cmdPalette')).toHaveClass(/active/);
  });

  test('lists every entry of the index when empty', async ({ page }) => {
    await expect(page.locator('#cmdResultsList .cmd-item')).toHaveCount(searchIndex.length);
  });

  test('finds a word that only appears in the content of a job', async ({ page }) => {
    await page.locator('#cmdSearchInput').fill('flakiness');
    const results = page.locator('#cmdResultsList .cmd-item');
    await expect(results.first()).toContainText('Anatec / WeSave');
    await expect(results.first()).toContainText('Extrait');
  });

  test('finds a job by a keyword that is not displayed', async ({ page }) => {
    await page.locator('#cmdSearchInput').fill('cap gemini');
    await expect(page.locator('#cmdResultsList .cmd-item').first()).toContainText('Capgemini');
  });
});

test('Catch My Stack shows every stack', async ({ page }) => {
  await page.goto('/catch-my-stack');
  await expect(page.locator('.sh-item')).toHaveCount(stacks.length);
});

test('the formations playlist lists every video', async ({ page }) => {
  await page.goto('/formations');
  await page.locator('[data-open-course]').first().click();
  await expect(page.locator('#playlistQueueList .yt-queue-item')).toHaveCount(playlist.length);
  await expect(page.locator('#queueVideoCounter')).toHaveText(
    `${playlist.length} Modules • +${playlistTotal()} au total`,
  );
});

test('the playlist total is computed from the durations', () => {
  expect(playlistTotal()).toBe('3h55');
  expect(playlistTotal([{ duration: '59:59' }, { duration: '00:01' }])).toBe('1h00');
});

test('stacks only link to existing jobs', async ({ page }) => {
  await page.goto('/about');
  for (const { id } of experiences) {
    await expect(page.locator(`[id="${id}"]`), `anchor #${id}`).toHaveCount(1);
  }
  const anchors = stacks
    .map(({ link }) => link)
    .filter((link) => link.startsWith('/about#'))
    .map((link) => link.slice('/about#'.length));
  const ids: readonly string[] = experiences.map(({ id }) => id);
  expect(anchors.filter((anchor) => !ids.includes(anchor))).toEqual([]);
});
