import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(path.join(ROOT, 'manifest.json'), 'utf8'));
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const context = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('requestfailed', request => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
const report = { raster_exports: [], viewports: [], fonts: {}, errors };

async function render(source, output, width, height) {
  await page.setViewportSize({ width, height });
  await page.goto(pathToFileURL(path.join(ROOT, source)).href);
  await page.evaluate(async () => {
    document.documentElement.style.width = '100vw';
    document.documentElement.style.height = '100vh';
    document.documentElement.style.display = 'block';
    await document.fonts.ready;
  });
  await page.screenshot({ path: path.join(ROOT, output), omitBackground: true });
  report.raster_exports.push({ file: output, width, height });
}

try {
  for (const asset of manifest.assets) {
    for (const width of asset.png_widths) {
      await render(`logos/svg/${asset.name}.svg`, `logos/png/${asset.name}-${width}.png`, width, Math.round(width * asset.height / asset.width));
    }
  }
  for (const size of [16, 32, 48]) await render('icones/favicon.svg', `icones/favicon-${size}.png`, size, size);
  for (const name of ['avatar-teal', 'avatar-creme']) await render(`icones/${name}.svg`, `icones/${name}.png`, 512, 512);
  await render('icones/apple-touch-icon.svg', 'icones/apple-touch-icon.png', 180, 180);
  for (const [name, width, height] of [['post',1080,1350], ['slide',1920,1080]]) {
    await render(`modelos/${name}-contornos.svg`, `modelos/${name}.png`, width, height);
    await render(`modelos/${name}-editavel.svg`, `previews/${name}-editavel.png`, width, height);
  }
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href);
  await page.evaluate(() => document.fonts.ready);
  report.fonts = await page.evaluate(() => ({
    bricolage: document.fonts.check('680 24px Bricolage'),
    manrope: document.fonts.check('400 16px Manrope'),
  }));
  assert.ok(report.fonts.bricolage && report.fonts.manrope);
  const broken = await page.locator('img').evaluateAll(nodes => nodes.filter(node => !node.complete || !node.naturalWidth).map(node => node.src));
  assert.deepEqual(broken, []);
  await page.pdf({ path: path.join(ROOT, 'guia-marca.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true });
  await page.screenshot({ path: path.join(ROOT, 'previews/desktop.png'), fullPage: true });
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(overflow, false, `Page overflow at ${width}px`);
    report.viewports.push({ width, overflow });
  }
  await page.setViewportSize({ width:390, height:844 });
  await page.screenshot({ path: path.join(ROOT,'previews/mobile.png'), fullPage:true });
  await page.screenshot({ path: path.join(ROOT,'previews/mobile-inicio.png') });
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  report.accessibility = { violations: axe.violations.map(v => ({ id:v.id, impact:v.impact, nodes:v.nodes.map(n=>n.target) })) };
  assert.deepEqual(report.accessibility.violations, [], 'Guide accessibility issues');
  assert.deepEqual(errors, []);
  await writeFile(path.join(ROOT, 'verification-browser.json'), JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({ exports: report.raster_exports.length, fonts:report.fonts, viewports: report.viewports, accessibility:report.accessibility, errors }));
} finally {
  await browser.close();
}
