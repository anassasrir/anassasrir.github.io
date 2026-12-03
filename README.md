# anassasrir-portfolio

Personal portfolio of Anass Asrir: Senior SDET / QA Architect.

> Migration to Astro (FR + EN) is in progress. This README describes the current static setup and will be updated as the migration lands.

## Stack (current)

- Static HTML pages + one global stylesheet ([style.css](style.css)) and script ([shared.js](shared.js))
- [case-study.css](case-study.css) for the TMS case study page
- Contact form via [Web3Forms](https://web3forms.com)
- Deployed to GitHub Pages by [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on push to `main`

## Getting started

Requires Node ≥ 22 and pnpm (version pinned in `package.json` → `packageManager`).

```sh
pnpm install
pnpm dev        # http://localhost:3000 (also prints a LAN URL for mobile testing)
```

## Tests

Playwright, desktop (1440×900) and mobile (Pixel 7) projects. The test server is started automatically on port 4310.

```sh
pnpm exec playwright install chromium   # first time only
pnpm test          # smoke tests + visual regression against the baselines
pnpm test:update   # regenerate the visual baselines (only after an intended design change)
pnpm test:report   # open the last HTML report
```

Baselines live in `tests/visual.spec.ts-snapshots/` and are OS-specific (`-win32` today).

## Structure

| Path | Purpose |
| --- | --- |
| `*.html` | Pages: home, projects, about (parcours), formations, TMS case study, catch-my-stack |
| `shared.js` | Search index, command palette, modals, timeline, formations player, Stack Hunter game |
| `icons/` | Tech and company logos |
| `data/activity/` | GitLab contribution calendars per employer (`/users/<username>/calendar.json` export), not yet displayed |
| `showcase_videos/` | TMS case study screen recordings |
| `qr/` | QR code image served by the site (QR modal) |
| `tools/qr/` | QR code / digital card / wallet pass generators (not part of the site): `node tools/qr/generate_qrcodes.js` |
| `serve.js` | Local dev server (clean URLs, `/api/contact` logger) |
