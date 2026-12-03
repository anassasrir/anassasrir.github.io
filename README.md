# anassasrir-portfolio

Personal portfolio of Anass Asrir: Senior SDET / QA Architect. Live at https://anassasrir.github.io

> Migration to Astro (FR + EN) is in progress: see [docs/ROADMAP.md](docs/ROADMAP.md). The pages are already built by Astro but still served unchanged from `src/legacy/` until they are ported one by one.

## Stack

- [Astro](https://astro.build) 7, static output (`build.format: 'file'`, so `/about` → `about.html`)
- Global stylesheet ([public/style.css](public/style.css)) and script ([public/shared.js](public/shared.js)), plus [public/case-study.css](public/case-study.css) for the TMS case study
- Contact form via [Web3Forms](https://web3forms.com)
- Tests: Playwright (smoke, redirects, visual regression); quality: Prettier, ESLint, Stylelint, lefthook
- Deployed to GitHub Pages by [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on push to `main`: only the built `dist/` is published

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

A lefthook pre-commit hook (installed by `pnpm install`) formats staged files and lints them. CI (`.github/workflows/ci.yml`) runs lint, format check, type-check and build on every pull request.

Legacy files (`src/legacy/`, `public/`) and `tools/` are excluded from formatting and linting until they are rewritten in Phase 3.

## Tests

Playwright, desktop (1440×900) and mobile (Pixel 7) projects. The tests build the site and run against `astro preview` on port 4310.

```sh
pnpm exec playwright install chromium   # first time only
pnpm test          # smoke, redirect and visual regression tests
pnpm test:update   # regenerate the visual baselines (only after an intended design change)
pnpm test:report   # open the last HTML report
```

Baselines live in `tests/visual.spec.ts-snapshots/` and are OS-specific (`-win32` today).

## Structure

| Path               | Purpose                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| `src/pages/`       | Routes. Each one currently returns its legacy page unchanged                                             |
| `src/legacy/`      | Original HTML pages, removed one by one as they are ported to Astro components                           |
| `public/`          | Static files served as-is: CSS, `shared.js`, icons, videos, CVs, QR image, favicon, portrait             |
| `astro.config.mjs` | Site URL, output format and redirects of old short URLs (`/parcours`, `/projets`, `/tms`, `/case-study`) |
| `tests/`           | Playwright specs and visual baselines                                                                    |
| `data/activity/`   | GitLab contribution calendars per employer (`/users/<username>/calendar.json` export), not yet displayed |
| `tools/qr/`        | QR code / digital card / wallet pass generators (not deployed): `node tools/qr/generate_qrcodes.cjs`     |
| `docs/`            | Roadmap and site study                                                                                   |
