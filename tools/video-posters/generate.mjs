/**
 * Poster frames of the demo videos (public/showcase_videos/*.webm → posters/*.webp), and the same
 * frame as a 1200×630 JPEG for link previews (posters/social/*.jpg: not every network reads WebP).
 * The browser of Playwright plays each video (served from a local origin so the frame can be read)
 * up to the chosen second and saves that frame. Existing posters are kept unless --force is given.
 * Usage: node tools/video-posters/generate.mjs [--force] [second=4]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const videos = join(root, 'public/showcase_videos');
const posters = join(videos, 'posters');
const social = join(posters, 'social');
const args = process.argv.slice(2);
const force = args.includes('--force');
const second = Number(args.find((arg) => !arg.startsWith('--')) ?? 4);
mkdirSync(social, { recursive: true });

const toBuffer = (dataUrl) => Buffer.from(dataUrl.split(',')[1], 'base64');

const browser = await chromium.launch();
const page = await browser.newPage();
// Same origin for the page and the media, otherwise the canvas cannot be exported
await page.route('http://posters.local/**', (route) => {
  const path = decodeURIComponent(new URL(route.request().url()).pathname.slice(1));
  if (!path) return route.fulfill({ contentType: 'text/html', body: '<body></body>' });
  return route.fulfill({ body: readFileSync(join(videos, path)) });
});
await page.goto('http://posters.local/');

for (const file of readdirSync(videos).filter((name) => name.endsWith('.webm'))) {
  const name = file.replace(/\.webm$/, '');
  const poster = join(posters, `${name}.webp`);

  if (force || !existsSync(poster)) {
    const frame = await page.evaluate(
      async ([src, time]) => {
        const video = document.createElement('video');
        video.muted = true;
        video.src = src;
        // Play up to the chosen second: a seek alone may leave the frame undecoded
        await video.play();
        await new Promise((resolve) => {
          const check = () =>
            video.currentTime >= time || video.ended
              ? resolve()
              : video.requestVideoFrameCallback(check);
          video.requestVideoFrameCallback(check);
        });
        video.pause();
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        return canvas.toDataURL('image/webp', 0.82);
      },
      [`/${file}`, second],
    );
    writeFileSync(poster, toBuffer(frame));
  }

  // Link preview: 1200×630 from the poster, cropped from the top so the page header stays in view
  const preview = await page.evaluate(async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const scale = canvas.width / image.naturalWidth;
    canvas
      .getContext('2d')
      .drawImage(image, 0, 0, image.naturalWidth, canvas.height / scale, 0, 0, 1200, 630);
    return canvas.toDataURL('image/jpeg', 0.85);
  }, `/posters/${name}.webp`);
  writeFileSync(join(social, `${name}.jpg`), toBuffer(preview));
  console.log(name);
}
await browser.close();
