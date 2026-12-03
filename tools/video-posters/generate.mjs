/**
 * Poster frames of the demo videos (public/showcase_videos/*.webm → posters/*.webp).
 * The browser of Playwright plays each video (served from a local origin so the frame can be read)
 * up to the chosen second and saves that frame.
 * Usage: node tools/video-posters/generate.mjs [second=4]
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const videos = join(root, 'public/showcase_videos');
const posters = join(videos, 'posters');
const second = Number(process.argv[2] ?? 4);
mkdirSync(posters, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
// Same origin for the page and the video, otherwise the canvas cannot be exported
await page.route('http://posters.local/**', (route) => {
  const name = decodeURIComponent(new URL(route.request().url()).pathname.slice(1));
  if (!name) return route.fulfill({ contentType: 'text/html', body: '<video></video>' });
  return route.fulfill({ contentType: 'video/webm', body: readFileSync(join(videos, name)) });
});
for (const file of readdirSync(videos).filter((name) => name.endsWith('.webm'))) {
  await page.goto('http://posters.local/');
  const dataUrl = await page.evaluate(async ([name, time]) => {
    const video = document.querySelector('video');
    video.muted = true;
    video.src = '/' + name;
    // Play up to the chosen second: a seek alone may leave the frame undecoded
    await video.play();
    await new Promise((resolve) => {
      const check = () => (video.currentTime >= time || video.ended ? resolve() : video.requestVideoFrameCallback(check));
      video.requestVideoFrameCallback(check);
    });
    video.pause();
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    return canvas.toDataURL('image/webp', 0.82);
  }, [file, second]);
  const out = join(posters, file.replace(/\.webm$/, '.webp'));
  writeFileSync(out, Buffer.from(dataUrl.split(',')[1], 'base64'));
  console.log(out);
}
await browser.close();
