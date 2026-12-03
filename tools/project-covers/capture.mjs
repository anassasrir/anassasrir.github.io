/**
 * Covers of the project cards (public/projects/*.webp): a screenshot of each live site and the
 * thumbnail of the first video of the course. Run again when a site changes.
 * Usage: node tools/project-covers/capture.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'public/projects');
mkdirSync(out, { recursive: true });

const sites = [
  { id: 'jolipas', url: 'https://jolipas-app.pages.dev/' },
  { id: 'equier', url: 'https://equier-momes.fr' },
];
const images = [
  { id: 'formation-sdet', url: 'https://i.ytimg.com/vi/BrR5-HWPjwE/maxresdefault.jpg' },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

/** Re-encodes an image (PNG or JPEG bytes) as WebP in the browser */
async function toWebp(bytes, type) {
  const dataUrl = await page.evaluate(
    async ([base64, mime]) => {
      const image = new Image();
      image.src = `data:${mime};base64,${base64}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', 0.82);
    },
    [bytes.toString('base64'), type],
  );
  return Buffer.from(dataUrl.split(',')[1], 'base64');
}

for (const { id, url } of sites) {
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
  // Let entrance animations settle
  await page.waitForTimeout(2500);
  const png = await page.screenshot();
  await page.goto('about:blank');
  writeFileSync(join(out, `${id}.webp`), await toWebp(png, 'image/png'));
  console.log(id);
}

for (const { id, url } of images) {
  const response = await fetch(url);
  const jpeg = Buffer.from(await response.arrayBuffer());
  writeFileSync(join(out, `${id}.webp`), await toWebp(jpeg, 'image/jpeg'));
  console.log(id);
}

await browser.close();
