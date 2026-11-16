import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
const failures = [];
page.on('pageerror', error => failures.push(error.message));
page.on('requestfailed', request => failures.push(`${request.url()}: ${request.failure()?.errorText}`));
await mkdir(path.join(ROOT, 'previews'), { recursive: true });

try {
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href);
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => ({
    bricolage: document.fonts.check('700 20px Bricolage'),
    gabarito: document.fonts.check('800 20px Gabarito'),
  }));
  assert.ok(fonts.bricolage && fonts.gabarito, 'Both licensed fonts must load.');
  const brokenImages = await page.locator('img').evaluateAll(images => images.filter(image => !image.complete || !image.naturalWidth).map(image => image.src));
  assert.deepEqual(brokenImages, [], 'All proposal images must load.');
  await page.locator('.overview').screenshot({ path: path.join(ROOT, 'previews', 'comparacao.png') });
  for (const id of ['a', 'b', 'c']) {
    await page.locator(`#proposta-${id}`).screenshot({ path: path.join(ROOT, 'previews', `${id}.png`) });
    await page.goto(pathToFileURL(path.join(ROOT, `assets/${id}/simbolo.svg`)).href);
    await page.setViewportSize({ width: 256, height: 256 });
    await page.screenshot({ path: path.join(ROOT, 'previews', `${id}-simbolo.png`), omitBackground: true });
    await page.setViewportSize({ width: 1440, height: 1100 });
    await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href);
    await page.evaluate(() => document.fonts.ready);
  }
  await page.pdf({ path: path.join(ROOT, 'comparacao.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true });
  const viewports = [];
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(overflow, false, `Horizontal overflow at ${width}px`);
    viewports.push({ width, horizontalOverflow: overflow });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(ROOT, 'previews', 'mobile.png'), fullPage: true });
  assert.deepEqual(failures, []);
  const report = { fonts, brokenImages, viewports, browserErrors: failures, inspected: 'Automated checks; visual review recorded separately in README.md.' };
  await writeFile(path.join(ROOT, 'verification.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report));
} finally {
  await browser.close();
}
