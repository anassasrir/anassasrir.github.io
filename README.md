# anassasrir-portfolio

Personal portfolio of Anass Asrir: Senior SDET / QA Architect. Live at https://anassasrir.github.io

> The site is in French at `/` and in English under `/en`; the switch in the header leads to the same page in the other language. Each page carries the search index of its language.

## Stack

- [Astro](https://astro.build) 7, static output (`build.format: 'file'`, so `/about` → `about.html`)
- Shared styles in [src/styles/site/](src/styles/site/) (tokens, base, dialogs) and typed scripts in [src/scripts/site/](src/scripts/site/) (search palette, contact form, QR window, toast), plus the scoped styles and scripts of each page and component
- Contact form via [Web3Forms](https://web3forms.com)
- Tests: Playwright (smoke, redirects, visual regression); quality: Prettier, ESLint, Stylelint, lefthook
- Deployed to GitHub Pages by [.github/workflows/deploy.yml](.github/workflows/deploy.yml) once the CI of `main` is green, with the official Pages actions: only the built `dist/` is published

## Getting started

Requires Node ≥ 24 and pnpm (version pinned in `package.json` → `packageManager`).

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview    # serve dist/ locally
pnpm check      # type-check Astro and TypeScript files
```

## Code quality

```sh
pnpm lint           # ESLint + Stylelint
pnpm format         # format with Prettier
pnpm format:check   # check formatting without writing
```

A lefthook pre-commit hook (installed by `pnpm install`) formats staged files and lints them. CI (`.github/workflows/ci.yml`) runs lint, format check, type-check, the chat corpus check and build on every pull request, then the Playwright suite (`e2e`) and Lighthouse on seven pages, mobile (`lighthouse`, budgets in `lighthouserc.json`: 90 for accessibility, best practices and SEO, 85 for performance; reports in the `lighthouse-reports` artifact). Run it locally after `pnpm build` with `pnpm dlx @lhci/cli@0.17.0 autorun`.

The legacy files in `public/` and `tools/` are excluded from formatting and linting until they are rewritten in Phase 3.

## Tests

Playwright, desktop (1440×900) and mobile (Pixel 7) projects. The tests build the site and run against `astro preview` on port 4310.

```sh
pnpm exec playwright install chromium   # first time only
pnpm test          # smoke, redirect and visual regression tests
pnpm test:update   # regenerate the visual baselines (only after an intended design change)
pnpm test:report   # open the last HTML report
```

Baselines live in `tests/*-snapshots/` and are OS-specific: `-win32` for local runs, `-linux` for CI. The `e2e` job of CI runs the whole suite in the official Playwright container of the version in the lockfile. After an intended design change, update the Windows baselines with `pnpm test:update`, push, then take the new Linux screenshots from the `linux-screenshots` artifact of the failed `e2e` job (`gh run download <run-id> -n linux-screenshots`), check them and commit them.

## Writing a blog article

Add `src/content/blog/<url-slug>.mdx` with its front matter (title of 70 characters at most, subtitle, description of 160 characters at most, dates, tags, cover and its link preview). The index, the RSS feed (`/blog/rss.xml`), the reading time, the table of contents (from the `##` headings) and the structured data follow on their own. Set `draft: true` to keep an article out of the build.

The English version of an article is the file of the same name in `src/content/blog/en/`, published at `/en/blog/<url-slug>` and in `/en/blog/rss.xml`. A test checks that every French article has one.

## Chat corpus

The chat of the site answers from `chat/corpus.json`: the site content as plain text passages (jobs, figures, skills, projects, courses, stacks, articles), in French and English, each with its page. It is built from an allow list of fields, without e-mail address, form key, CV file or code, and the build fails if a passage looks like sensitive data (e-mail, phone, IBAN, key, token, password).

```bash
pnpm chat:corpus           # rebuild chat/corpus.json after a content change, then commit it
pnpm chat:corpus --check   # fail if it is out of date or holds sensitive data (run by CI)
```

People other than Anass named in the content are replaced by their role through `chat/build/third-parties.ts`.

## Chat Worker

The chat is a Cloudflare Worker (`chat/`, free plan) called by the site with `POST /ask`. For each question it:

1. checks the origin, the Turnstile token, the rate (3 questions a minute per visitor) and the daily cap (`DAILY_CAP`, below the free Workers AI quota);
2. finds the closest passages of the corpus in the visitor's language (multilingual vectors, words of the question, a bonus for the page the visitor is on);
3. answers "unknown" without calling the model when no passage is relevant;
4. asks the model (`MODEL` in `chat/wrangler.jsonc`) to answer from the numbered passages only, and to cite them;
5. replaces a reply without valid citation by "unknown", masks any sensitive data, and returns the answer with the pages of its sources;
6. logs the question anonymized (sensitive data masked, no IP), purged after 30 days.

The logic lives in `chat/src/` and is tested with fake bindings (`tests/chat-worker.spec.ts`); `chat/worker.ts` wires it to Cloudflare.

```bash
pnpm chat:embed   # vectors of the corpus (needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN, empty without)
pnpm chat:dev     # run the Worker locally (Workers AI runs remotely: `pnpm exec wrangler login` in chat/ first)
```

For local runs, `chat/.dev.vars` holds `TURNSTILE_SECRET=1x0000000000000000000000000000000AA`, the Turnstile test key that always passes.

**Deployment**: `.github/workflows/chat-deploy.yml` checks the corpus, computes the vectors, applies the D1 migrations and deploys, on every push to `main` that changes the chat or the content. It does nothing until the repository has the secrets `CLOUDFLARE_API_TOKEN` (Workers, Workers AI and D1, edit) and `CLOUDFLARE_ACCOUNT_ID`. One-time setup, in `chat/`: `pnpm exec wrangler d1 create chat` (its id goes into `wrangler.jsonc`) and `pnpm exec wrangler secret put TURNSTILE_SECRET`.

## Chat panel

Every page has a chat panel (`src/components/ChatPanel.astro`), opened by the "Demander" / "Ask" button of the header, the ⌘K palette, the link of the home page or the `#chat` address, never on its own. Its conversation code (`src/scripts/site/chat-panel.ts`) and Turnstile load the first time it opens. Answers are written as text (only bold, lists and paragraphs keep their shape), sources link to pages of the site only, and when there is no answer the contact form opens with the question.

The Worker address and the public Turnstile key are in `src/data/chat.ts`. To try the panel against a local Worker (`pnpm chat:dev`):

```sh
PUBLIC_CHAT_URL=http://localhost:8787/ask PUBLIC_TURNSTILE_SITEKEY=1x00000000000000000000AA pnpm dev
```

The tests (`tests/chat-panel.spec.ts`) simulate the Worker and Turnstile.

## Structure

| Path                   | Purpose                                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/pages/`           | Routes, rendered from the data with their own styles; `en/` holds the English routes                                                             |
| `src/views/`           | Pages shared by both languages (`/` and `/en`), rendered in the language of the route                                                            |
| `chat/`                | The site chat: corpus and vectors build (`build/`), Worker logic (`src/`), Cloudflare entry and config, D1 migrations, generated `corpus.json`   |
| `src/i18n/`            | Languages, localized addresses, interface texts and the messages of the scripts                                                                  |
| `src/components/`      | Shared parts (header, footer, contact form, search palette...); `blog/` holds the parts of the articles (demo video, code sample, tool logos...) |
| `src/content/blog/`    | Blog articles, one MDX file each; the file name is the URL (`/blog/<file name>`) and the front matter is checked by `src/content.config.ts`      |
| `src/data/`            | Content: profile, jobs, projects, courses, tool logos...                                                                                         |
| `src/lib/`             | Build-time helpers (blog: published articles, reading time, dates)                                                                               |
| `src/scripts/`         | Typed scripts: `site/` for every page (search, contact form, QR window, toast, years), the rest for one page (timeline, courses, game, CV menu)  |
| `src/styles/`          | `site.css` (tokens, base and dialogs, linked before the other styles), blog article styles, page widths                                          |
| `public/`              | Static files served as-is: icons, videos, CVs, QR image, favicon, portrait                                                                       |
| `astro.config.mjs`     | Site URL, output format, MDX and code highlighting, redirects of old URLs (`/parcours`, `/projets`, `/tms`, `/case-study`, `/tms-case-study`)    |
| `tests/`               | Playwright specs and visual baselines                                                                                                            |
| `data/activity/`       | GitLab contribution calendars per employer (`/users/<username>/calendar.json` export), not yet displayed                                         |
| `tools/qr/`            | QR code / digital card / wallet pass generators (not deployed): `node tools/qr/generate_qrcodes.cjs`                                             |
| `tools/video-posters/` | Poster frames of the demo videos and their 1200×630 link previews: `node tools/video-posters/generate.mjs`                                       |
| `tools/og/`            | Link preview (1200×630) of each page and language, in `public/og/`: `node tools/og/generate.mjs`                                                 |
| `docs/`                | Roadmap and site study                                                                                                                           |
