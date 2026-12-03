import { expect, test } from '@playwright/test';
import { keyFigures, skillFamilies } from '../src/data/about';
import { experiences } from '../src/data/experiences';
import { courses, playlist, syllabus } from '../src/data/formations';
import { pitch, sectionLinks } from '../src/data/home';
import { projectCategories, projects } from '../src/data/projects';
import { stacks } from '../src/data/stacks';
import { alternatePath, localizePath } from '../src/i18n';
import { ui } from '../src/i18n/ui';

const en = ui.en;

test.describe('English home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en');
  });

  test('is in English and open to search engines', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(en.home.title);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.locator('.hub-pitch')).toHaveText(pitch.en);
    await expect(page.locator('.hub-ctas [data-open-contact]')).toHaveText(en.home.contact);
    await expect(page.locator('.site-brand')).toHaveAttribute('href', '/en');
  });

  test('links to the English pages, or to the French ones not translated yet', async ({ page }) => {
    await expect(page.locator('.hub-nav a[href="/en/about"]')).toHaveText('Career');
    for (const { href, label } of sectionLinks) {
      const url = localizePath(href, 'en');
      await expect(page.locator(`.hub-nav a[href="${url}"]`)).toHaveText(label.en);
    }
  });

  test('the contact form speaks English', async ({ page }) => {
    await page.locator('#openContactBtn').click();
    await expect(page.locator('#contactModalTitle')).toHaveText(en.contact.title);
    await page.locator('#submitContactBtn').click();
    await expect(page.locator('#emailError')).toHaveText('Please enter a valid email address.');
  });

  test('the search palette speaks English', async ({ page }) => {
    await page.locator('#openCmdBtn').click();
    const input = page.locator('#cmdSearchInput');
    await expect(input).toHaveAttribute('placeholder', en.palette.placeholder);
    await input.fill('zzzz');
    await expect(page.locator('.cmd-empty')).toContainText('No results for');
  });
});

test('French pages stay in French', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');
});

const SITE = 'https://anassasrir.github.io';

test('each page names its versions in both languages for search engines', async ({ page }) => {
  for (const [fr, en] of [
    ['/', '/en'],
    ['/about', '/en/about'],
    ['/blog/cockpit-qualite-e2e-plateforme-tms', '/en/blog/cockpit-qualite-e2e-plateforme-tms'],
  ]) {
    for (const path of [fr, en]) {
      await page.goto(path);
      const link = (lang: string) => page.locator(`link[rel="alternate"][hreflang="${lang}"]`);
      await expect(link('fr')).toHaveAttribute('href', `${SITE}${fr}`);
      await expect(link('en')).toHaveAttribute('href', `${SITE}${en}`);
      await expect(link('x-default')).toHaveAttribute('href', `${SITE}${fr}`);
    }
  }
});

test('the English search finds English texts and leads to English pages', async ({ page }) => {
  await page.goto('/en/about');
  await page.locator('#openCmdBtn').click();
  await page.locator('#cmdSearchInput').fill('flaky');
  const first = page.locator('#cmdResultsList .cmd-item').first();
  await expect(first).toBeVisible();
  await page.locator('#cmdSearchInput').fill('side projects');
  await expect(page.locator('.cmd-item-title', { hasText: 'Side Projects & Dev' })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/en\/projects$/);
});

test('the CV menu offers the version of the page language first', async ({ page }) => {
  for (const [path, first] of [
    ['/', 'fr'],
    ['/en', 'en'],
  ]) {
    await page.goto(path);
    await expect(page.locator('.cv-badge-lang').first()).toHaveAttribute('data-dl-lang', first);
    await expect(page.locator('.cv-menu-item').first()).toHaveAttribute(
      'download',
      first === 'fr' ? 'CV_ANASS_ASRIR.pdf' : 'RESUME_ANASS_ASRIR.pdf',
    );
  }
});

test.describe('English career page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en/about');
  });

  test('shows the jobs, figures and skills in English', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const cards = page.locator('.timeline-card');
    for (const [index, job] of experiences.entries()) {
      await expect(cards.nth(index).locator('.timeline-role')).toHaveText(job.role.en);
      await expect(cards.nth(index).locator('.timeline-bullets li')).toHaveCount(
        job.bullets.en.length,
      );
    }
    await expect(page.locator('#anatec strong').first()).toHaveText('QA strategy for 4 squads');
    await expect(page.locator('.timeline-period').first()).toContainText('Current role · Since');
    for (const figure of keyFigures) {
      await expect(page.locator('.bento-label', { hasText: figure.label.en })).toBeVisible();
    }
    for (const family of skillFamilies) {
      await expect(page.locator('.sh-family-name', { hasText: family.name.en })).toBeVisible();
    }
  });

  test('the header highlights the section and links to the English pages', async ({ page }) => {
    const active = page.locator('.site-nav-link.is-active');
    await expect(active).toHaveText('Career');
    await expect(active).toHaveAttribute('href', '/en/about');
    await expect(page.locator('.site-brand')).toHaveAttribute('href', '/en');
  });
});

test('the English game describes the stacks in English', async ({ page }) => {
  await page.goto('/en/catch-my-stack');
  const [first] = stacks;
  await page.locator(`.sh-item[data-id="${first.id}"]`).dispatchEvent('mouseenter');
  const popover = page.locator('#shPopover');
  await expect(popover.locator('#shPopoverRole')).toHaveText(first.role.en);
  await expect(popover.locator('#shPopoverLink')).toHaveAttribute('href', `/en${first.link}`);
  await page.locator('#shResetBtn').click();
  await expect(page.locator('#toastMsg')).toHaveText(/Arena reset/);
});

test('the English projects page tells each story in English', async ({ page }) => {
  await page.goto('/en/projects');
  for (const project of projects) {
    const card = page.locator('.project-card').filter({ hasText: project.title.en });
    await expect(card.locator('dt')).toHaveText(['Problem', 'Solution', 'Result']);
    await expect(card.locator('dd').first()).toHaveText(project.problem.en);
  }
  for (const category of projectCategories) {
    await expect(page.locator(`#title-${category.kind}`)).toContainText(category.title.en);
  }
  await expect(page.locator('.project-logos').first()).toHaveAttribute(
    'aria-label',
    'Cypress and JavaScript',
  );
});

test('the English courses page describes the French videos in English', async ({ page }) => {
  await page.goto('/en/formations');
  await expect(page.locator('.formation-card-title').first()).toHaveText(courses[0].title.en);
  await expect(page.locator('.page-subtitle')).toContainText('The videos are in French');
  await page.locator('[data-open-course]').click();
  await expect(page.locator('#activeVideoDesc')).toHaveText(playlist[0].description.en);
  await page.locator('#nextVideoBtn').click();
  await expect(page.locator('#activeVideoDesc')).toHaveText(playlist[1].description.en);
  await expect(page.locator('.yt-queue-item.is-active .yt-queue-idx')).toHaveText('▶ NOW PLAYING');
  await expect(page.locator('.curriculum-title').first()).toHaveText(syllabus[0].title.en);
});

test.describe('English blog', () => {
  const ARTICLE = '/en/blog/cockpit-qualite-e2e-plateforme-tms';

  test('lists the English articles, with an English feed', async ({ page, request }) => {
    await page.goto('/en/blog');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const link = page.locator('.post-card-title a');
    await expect(link).toHaveAttribute('href', ARTICLE);
    await expect(link).toHaveText('Building a TMS platform and an E2E quality cockpit');
    await expect(page.locator('.post-card-meta')).toContainText('min read');
    await expect(page.locator('.post-card-meta time')).toHaveText('November 27, 2026');
    await expect(page.locator('.blog-rss')).toHaveAttribute('href', '/en/blog/rss.xml');

    const feed = await (await request.get('/en/blog/rss.xml')).text();
    expect(feed).toContain('<language>en-US</language>');
    expect(feed).toContain(`https://anassasrir.github.io${ARTICLE}`);
  });

  test('the article is in English, with its demos and links to the English pages', async ({
    page,
  }) => {
    await page.goto(ARTICLE);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.article-toc summary')).toHaveText('Contents');
    await expect(page.locator('.article-body h2').first()).toHaveText(
      'Context and origins of the project',
    );
    await expect(page.locator('.article-body .demo')).toHaveCount(8);
    await expect(page.locator('.demo-number').first()).toContainText('Demo 1');
    await expect(page.locator('.code-block-copy').first()).toHaveText('Copy');
    await expect(page.locator('.article-breadcrumb-link')).toHaveAttribute('href', '/en/blog');
    await expect(page.locator('.article-author')).toHaveAttribute('href', '/en/about');
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(jsonLd!).inLanguage).toBe('en-US');
  });

  test('every French article has its English version', async ({ request }) => {
    const french = await (await request.get('/blog/rss.xml')).text();
    const slugs = [
      ...french.matchAll(/<link>https:\/\/anassasrir\.github\.io\/blog\/([^<]+)<\/link>/g),
    ];
    expect(slugs.length).toBeGreaterThan(0);
    for (const [, slug] of slugs) {
      expect((await request.get(`/en/blog/${slug}`)).status()).toBe(200);
    }
  });
});

test('the other language of a page is the same page', () => {
  expect(alternatePath('/', 'en')).toBe('/en');
  expect(alternatePath('/en', 'fr')).toBe('/');
  expect(alternatePath('/about', 'en')).toBe('/en/about');
  expect(alternatePath('/en/blog/cockpit-qualite-e2e-plateforme-tms', 'fr')).toBe(
    '/blog/cockpit-qualite-e2e-plateforme-tms',
  );
});

test('the language switch leads to the same page in the other language', async ({ page }) => {
  await page.goto('/about');
  const current = page.locator('.site-lang [aria-current]');
  await expect(current).toHaveText('FR');
  await page.locator('.site-lang a').click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(current).toHaveText('EN');
  await page.locator('.site-lang a').click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
});
