/**
 * Link previews (Open Graph) of each page, 1200 × 630, in the colours and fonts of the site:
 * public/og/<page>.jpg, used by BaseLayout.astro. The article has its own (its cover).
 * Run again when a page title changes.
 * Usage: node tools/og/generate.mjs
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'public/og');
mkdirSync(out, { recursive: true });

const dataUrl = (path, mime) =>
  `data:${mime};base64,${readFileSync(join(root, path)).toString('base64')}`;
const font = (file) => dataUrl(`node_modules/@fontsource/${file}`, 'font/woff2');
const portrait = dataUrl('public/anass-bw-transparent.png', 'image/png');
const logo = dataUrl('public/logo.png', 'image/png');

/** Name of the file (the page path, "home" for the root), kicker and title, in each language */
const pages = [
  { id: 'home', fr: ['Portfolio', 'Head of QA & SDET Architect'], en: ['Portfolio', 'Head of QA & SDET Architect'] },
  { id: 'about', fr: ['Parcours', 'Parcours & Impact'], en: ['Career', 'Career & Impact'] },
  { id: 'projects', fr: ['Projets', 'Projets Personnels & Dev'], en: ['Projects', 'Side Projects & Dev'] },
  { id: 'formations', fr: ['Formations', 'Formations vidéo gratuites'], en: ['Courses', 'Free video courses'] },
  { id: 'blog', fr: ['Blog', 'Qualité, tests et CI/CD'], en: ['Blog', 'Quality, testing and CI/CD'] },
  { id: 'catch-my-stack', fr: ['Mini-jeu', 'Catch My Stack'], en: ['Mini-game', 'Catch My Stack'] },
];

const subtitle = 'Test Automation · Shift-Left · CI/CD';

const html = (kicker, title) => `<!doctype html>
<html><head><style>
  @font-face { font-family: Inter; font-weight: 400; src: url(${font('inter/files/inter-latin-400-normal.woff2')}); }
  @font-face { font-family: Inter; font-weight: 600; src: url(${font('inter/files/inter-latin-600-normal.woff2')}); }
  @font-face { font-family: Inter; font-weight: 800; src: url(${font('inter/files/inter-latin-800-normal.woff2')}); }
  @font-face { font-family: Mono; font-weight: 500; src: url(${font('jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden; position: relative;
    background:
      radial-gradient(circle at 20% 0%, rgb(94 106 210 / 28%) 0%, transparent 55%),
      linear-gradient(rgb(255 255 255 / 3%) 1px, transparent 1px) 0 0 / 48px 48px,
      linear-gradient(90deg, rgb(255 255 255 / 3%) 1px, transparent 1px) 0 0 / 48px 48px,
      #08090a;
    font-family: Inter; color: #f7f8f8;
  }
  .text { position: absolute; left: 80px; top: 80px; width: 700px; height: 470px; display: flex; flex-direction: column; }
  .logo { width: 56px; height: 56px; }
  .kicker {
    margin-top: 56px; align-self: flex-start; padding: 8px 18px; border-radius: 999px;
    border: 1px solid rgb(94 106 210 / 40%); background: rgb(94 106 210 / 15%);
    font-family: Mono; font-size: 22px; color: #a5b4fc;
  }
  h1 { margin-top: 24px; font-size: 68px; font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; text-wrap: balance; }
  .who { margin-top: auto; font-size: 26px; font-weight: 600; }
  .who span { display: block; margin-top: 8px; font-size: 22px; font-weight: 400; color: #8a8f98; }
  .portrait {
    position: absolute; right: 40px; bottom: 0; width: 400px;
    filter: drop-shadow(0 20px 40px rgb(0 0 0 / 80%));
  }
</style></head>
<body>
  <div class="text">
    <img class="logo" src="${logo}" alt="">
    <div class="kicker">${kicker}</div>
    <h1>${title}</h1>
    <div class="who">Anass Asrir<span>${subtitle} · anassasrir.github.io</span></div>
  </div>
  <img class="portrait" src="${portrait}" alt="">
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const { id, ...languages } of pages) {
  for (const [lang, [kicker, title]] of Object.entries(languages)) {
    await page.setContent(html(kicker, title), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const file = join(out, lang === 'fr' ? `${id}.jpg` : `en-${id}.jpg`);
    await page.screenshot({ path: file, type: 'jpeg', quality: 85 });
    console.log(file);
  }
}
await browser.close();
