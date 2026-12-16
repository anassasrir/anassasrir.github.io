import { expect, test, type Page, type Request } from '@playwright/test';

// Never reach Cloudflare from the tests: the Worker and Turnstile are simulated
const ENDPOINT = 'https://chat.anass-asrir-auditeur.workers.dev/ask';
const TURNSTILE = 'https://challenges.cloudflare.com/turnstile/v0/api.js*';
const FAKE_TURNSTILE = `window.turnstile = {
  render(container, options) { window.__turnstile = options; return 'widget'; },
  reset() {},
  execute() { setTimeout(() => window.__turnstile.callback('test-token'), 0); },
};`;

type Reply = { status?: number; json?: unknown; abort?: boolean };

/** Simulates the Worker; returns the bodies it received */
async function mockChat(page: Page, replies: Reply[]) {
  const bodies: Record<string, unknown>[] = [];
  await page.route(TURNSTILE, (route) =>
    route.fulfill({ contentType: 'application/javascript', body: FAKE_TURNSTILE }),
  );
  await page.route(ENDPOINT, (route) => {
    bodies.push(route.request().postDataJSON() as Record<string, unknown>);
    const reply = replies[Math.min(bodies.length - 1, replies.length - 1)];
    if (reply.abort) return route.abort();
    return route.fulfill({ status: reply.status ?? 200, json: reply.json });
  });
  return bodies;
}

const panel = (page: Page) => page.locator('#chatPanel');
const lastAnswer = (page: Page) => page.locator('.chat-msg-reply[data-status]').last();

async function openChat(page: Page) {
  await page.locator('#openChatBtn').click();
  await expect(panel(page)).toHaveClass(/show/);
  await expect(page.locator('#chatInput')).toBeFocused();
}

async function ask(page: Page, question: string) {
  await page.locator('#chatInput').fill(question);
  await page.keyboard.press('Enter');
}

const answered = {
  json: {
    status: 'answered',
    answer:
      'Anass est **Head of QA** chez Anatec.\n\n- Stratégie qualité\n- <img src=x onerror=alert(1)>',
    sources: [
      { title: 'Anatec', url: '/about#anatec' },
      { title: 'Ailleurs', url: 'https://example.com' },
    ],
  },
};

test('the header button opens the panel, which loads nothing before', async ({ page }) => {
  const turnstile: Request[] = [];
  page.on('request', (request) => {
    if (request.url().includes('challenges.cloudflare.com')) turnstile.push(request);
  });
  await mockChat(page, [answered]);
  await page.goto('/about');
  await expect(panel(page)).toHaveAttribute('aria-hidden', 'true');
  await expect(panel(page)).toBeHidden();
  expect(turnstile).toHaveLength(0);

  await openChat(page);
  await expect(panel(page)).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('.chat-suggestion')).toHaveCount(4);
  await expect(page.locator('.chat-legal')).toContainText('30 jours');
  await expect.poll(() => turnstile.length).toBeGreaterThan(0);

  await page.keyboard.press('Escape');
  await expect(panel(page)).toBeHidden();
  await expect(page.locator('#openChatBtn')).toBeFocused();
});

test('an answer shows its text safely and links to its sources', async ({ page }) => {
  const bodies = await mockChat(page, [answered]);
  await page.goto('/about');
  await openChat(page);
  await page.locator('.chat-suggestion').first().click();

  const answer = lastAnswer(page);
  await expect(answer).toHaveAttribute('data-status', 'answered');
  await expect(answer.locator('strong')).toHaveText('Head of QA');
  await expect(answer.locator('li')).toHaveCount(2);
  await expect(answer).toContainText('<img src=x onerror=alert(1)>');
  await expect(answer.locator('img')).toHaveCount(0);
  // Only the pages of the site become links
  await expect(answer.locator('.chat-source')).toHaveCount(1);
  await expect(answer.locator('.chat-source')).toHaveAttribute('href', '/about#anatec');
  await expect(page.locator('.chat-suggestions')).toHaveCount(0);

  expect(bodies[0]).toMatchObject({
    question: 'Quel est le poste actuel d’Anass ?',
    lang: 'fr',
    page: '/about',
    history: [],
    token: 'test-token',
  });

  // A source closes the panel and goes to the page
  await answer.locator('.chat-source').click();
  await expect(panel(page)).toBeHidden();
  await expect(page).toHaveURL(/\/about#anatec$/);
});

test('a greeting or a thank-you is answered without asking the Worker', async ({ page }) => {
  const bodies = await mockChat(page, [answered]);
  await page.goto('/');
  await openChat(page);
  await ask(page, 'Bonjour !');
  await expect(lastAnswer(page)).toHaveAttribute('data-status', 'greeting');
  await expect(lastAnswer(page)).toContainText('Posez-moi une question');
  await ask(page, 'merci beaucoup');
  await expect(lastAnswer(page)).toHaveAttribute('data-status', 'thanks');
  // A question that starts with a greeting still goes to the Worker
  await ask(page, 'Bonjour, où travaille-t-il ?');
  await expect(lastAnswer(page)).toHaveAttribute('data-status', 'answered');
  expect(bodies).toHaveLength(1);
});

test('a follow-up question sends the previous exchange', async ({ page }) => {
  const bodies = await mockChat(page, [answered]);
  await page.goto('/');
  await openChat(page);
  await ask(page, 'Où travaille-t-il ?');
  await expect(lastAnswer(page)).toHaveAttribute('data-status', 'answered');
  await ask(page, 'Depuis quand ?');
  await expect(page.locator('.chat-msg-reply[data-status]')).toHaveCount(2);

  expect(bodies[1].history).toEqual([
    { role: 'user', content: 'Où travaille-t-il ?' },
    { role: 'assistant', content: (answered.json as { answer: string }).answer },
  ]);
  expect(bodies[1].page).toBe('/');
});

test('without an answer, the contact form opens with the question', async ({ page }) => {
  await mockChat(page, [{ json: { status: 'unknown' } }]);
  await page.goto('/');
  await openChat(page);
  await ask(page, 'Quel est son salaire ?');

  const answer = lastAnswer(page);
  await expect(answer).toContainText('Je ne trouve pas cette information');
  await answer.locator('.chat-contact').click();
  await expect(panel(page)).toBeHidden();
  await expect(page.locator('#contactModal')).toHaveClass(/show/);
  await expect(page.locator('#contactSubject')).toHaveValue('Question depuis le chat du site');
  await expect(page.locator('#contactMessage')).toHaveValue(/« Quel est son salaire \? »/);
  // The whole message shows, without a scrollbar
  const message = page.locator('#contactMessage');
  expect(await message.evaluate((field) => field.scrollHeight <= field.clientHeight)).toBe(true);

  // Opened another way, the form no longer holds the chat question
  await page.keyboard.press('Escape');
  await page.locator('#openContactBtn').click();
  await expect(page.locator('#contactSubject')).toHaveValue('');
  await expect(message).toHaveValue('');
});

test('the ask and search buttons keep their width in both languages', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'Round icons on phones');
  const widths = async (path: string) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    return page.evaluate(() =>
      ['#openCmdBtn', '#openChatBtn'].map((id) =>
        Math.round(document.getElementById(id.slice(1))?.getBoundingClientRect().width ?? 0),
      ),
    );
  };
  expect(await widths('/en/about')).toEqual(await widths('/about'));
});

test('refusals, limits and failures say so and offer the contact form', async ({ page }) => {
  await mockChat(page, [
    { json: { status: 'refused' } },
    { status: 429, json: { status: 'limit' } },
    { status: 502, json: {} },
    { abort: true },
  ]);
  await page.goto('/');
  await openChat(page);
  const expected = [
    ['refused', 'Je ne peux pas répondre'],
    ['limit', 'Trop de questions'],
    ['error', 'ne répond pas'],
    ['error', 'ne répond pas'],
  ] as const;
  for (const [index, [status, text]] of expected.entries()) {
    await ask(page, `Question ${index + 1}`);
    await expect(page.locator('.chat-msg-reply[data-status]')).toHaveCount(index + 1);
    await expect(lastAnswer(page)).toHaveAttribute('data-status', status);
    await expect(lastAnswer(page)).toContainText(text);
    await expect(lastAnswer(page).locator('.chat-contact')).toBeVisible();
  }
});

test('the English panel asks in English', async ({ page }) => {
  const bodies = await mockChat(page, [answered]);
  await page.goto('/en/projects');
  await page.locator('#openChatBtn').click();
  await expect(page.locator('#chatPanelTitle')).toHaveText('Ask');
  await expect(page.locator('.chat-legal')).toContainText('30 days');
  await page.locator('.chat-suggestion').first().click();
  await expect(lastAnswer(page)).toHaveAttribute('data-status', 'answered');
  expect(bodies[0]).toMatchObject({ lang: 'en', page: '/en/projects' });
});

test('the palette, the home link and #chat open the panel', async ({ page }) => {
  await mockChat(page, [answered]);
  await page.goto('/projects');
  await page.locator('#openCmdBtn').click();
  await page.locator('#cmdSearchInput').fill('poser une question');
  await page.keyboard.press('Enter');
  await expect(panel(page)).toHaveClass(/show/);

  await page.goto('/');
  await page.locator('.hub-ask').click();
  await expect(panel(page)).toHaveClass(/show/);

  await page.goto('/formations#chat');
  await expect(panel(page)).toHaveClass(/show/);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/formations$/);
});

test('the closed panel never widens the page', async ({ page }) => {
  for (const path of ['/', '/en', '/about', '/en/blog']) {
    await page.goto(path);
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    // Same width, or less than the window when the vertical scrollbar takes its place
    expect(scroll, path).toBeLessThanOrEqual(client);
  }
});

test('the keyboard stays inside the open panel', async ({ page }) => {
  await mockChat(page, [answered]);
  await page.goto('/');
  await openChat(page);
  for (let step = 0; step < 12; step++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#chatPanel'))).toBe(true);
  }
});

test('the open panel matches the baseline', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-01T10:00:00'));
  await mockChat(page, [answered]);
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await openChat(page);
  await page.locator('.chat-suggestion').first().click();
  await expect(lastAnswer(page)).toHaveAttribute('data-status', 'answered');
  await page.locator('#chatInput').blur();
  await expect(page).toHaveScreenshot('chat-panel.png');
});
