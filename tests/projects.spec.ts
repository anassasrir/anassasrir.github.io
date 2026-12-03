import { expect, test } from '@playwright/test';
import { projectCategories, projects } from '../src/data/projects';
import { tools } from '../src/data/tools';

test.beforeEach(async ({ page }) => {
  await page.goto('/projects');
});

test('every project has its card in its section', async ({ page }) => {
  await expect(page.locator('main .project-card')).toHaveCount(projects.length);
  for (const { kind } of projectCategories) {
    const count = projects.filter((project) => project.kind === kind).length;
    await expect(page.locator(`#section-${kind} .project-card`)).toHaveCount(count);
    await expect(page.locator(`#section-${kind} .project-section-count`)).toHaveText(String(count));
  }
});

test('each card tells the problem, the solution and the result', async ({ page }) => {
  for (const project of projects) {
    const card = page.locator('.project-card').filter({ hasText: project.title });
    await expect(card.locator('dt')).toHaveText(['Problème', 'Solution', 'Résultat']);
    await expect(card.locator('dd')).toHaveText([
      project.problem,
      project.solution,
      project.result,
    ]);
  }
});

test('the stack is shown with official logos, not emojis', async ({ page }) => {
  for (const project of projects) {
    const card = page.locator('.project-card').filter({ hasText: project.title });
    const alts = await card
      .locator('.tool-logos img')
      .evaluateAll((images) => images.map((img) => img.getAttribute('alt')));
    expect(alts).toEqual(project.stack.map((id) => tools[id].name));
  }
});

test('every cover is a screenshot that loads or an excerpt of code', async ({ page }) => {
  for (const project of projects) {
    const card = page.locator('.project-card').filter({ hasText: project.title });
    if (project.cover.kind === 'image') {
      const image = card.locator('.project-cover img');
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
        .toBeGreaterThan(0);
    } else {
      await expect(card.locator('.project-code-file')).toHaveText(project.cover.file);
      await expect(card.locator('pre.astro-code')).toBeVisible();
    }
  }
});

test('external projects open in a new tab, pages of the site do not', async ({ page }) => {
  for (const { url } of projects) {
    const link = page.locator(`main a.project-link[href="${url}"]`);
    if (/^https?:/.test(url)) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    } else {
      await expect(link).not.toHaveAttribute('target');
    }
  }
});

test('the whole card leads to the project', async ({ page }) => {
  const card = page.locator('.project-card').filter({ hasText: 'Formation gratuite' });
  await card.click();
  await expect(page).toHaveURL(/\/formations(\.html)?$/);
});

test('no project links to the blog article any more', async ({ page }) => {
  await expect(page.locator('main a[href*="/blog"]')).toHaveCount(0);
});
