import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { expect } from 'playwright/test';
import AxeBuilder from '@axe-core/playwright';
const origin = process.env.CHAMA_BACKLOG_ORIGIN ?? 'http://127.0.0.1:4639';
const output = process.env.CHAMA_BACKLOG_OUTPUT ?? 'output/backlog-review/local';
await mkdir(output, { recursive: true });
const report = { origin, observedAt: new Date().toISOString(), checks: [], audits: [], errors: [], passed: false };
const browser = await chromium.launch({ executablePath: '/tmp/chama-architecture-browser/chrome', chromiumSandbox: true });
const context = await browser.newContext({ locale: 'pt-BR', reducedMotion: 'reduce', viewport: { width: 1440, height: 1050 } });
const page = await context.newPage();
page.on('pageerror', error => report.errors.push(error.message));
page.on('response', response => { if (response.status() >= 400 && new URL(response.url()).origin === origin) report.errors.push(`${response.status()} ${response.url()}`); });
async function visit(path) {
  const response = await page.goto(origin + path);
  if (response) assert.equal(response.status(), 200);
  await expect(page.locator('h1')).toHaveCount(1);
  await page.evaluate(() => document.fonts.ready);
}
try {
  for (const theme of ['light', 'dark']) {
    await visit('/product/backlog');
    await page.evaluate(value => localStorage.setItem('chama-docs-theme', value), theme);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1050 });
      await visit('/product/backlog');
      await expect(page.locator('html')).toHaveAttribute('data-chama-theme', theme);
      await expect(page.locator('h1')).toHaveText('Backlog e evoluções');
      for (const id of ['B04', 'B09', 'B01', 'B10', 'B06']) await expect(page.locator(`[data-backlog-id="${id}"]`)).toBeVisible();
      const summary = page.locator('#b09 summary');
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#b09 details')).toHaveAttribute('open', '');
      await expect(page.locator('#b09')).toContainText('não exige solucionar o problema da entrega');
      await expect(page.locator('#b09 dd').filter({ hasText: 'Hoje, a confirmação explícita do entregador' })).toBeVisible();
      await page.keyboard.press('Space');
      await expect(page.locator('#b09 details')).not.toHaveAttribute('open', '');
      await page.locator('[data-backlog-id] details').evaluateAll(nodes => nodes.forEach(node => node.open = true));
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const violations = result.violations.map(v => ({ id: v.id, impact: v.impact, targets: v.nodes.map(n => n.target) }));
      report.audits.push({ theme, width, violations });
      assert.deepEqual(violations, []);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      assert.equal(overflow, false);
      await page.locator('[data-backlog-id] details').evaluateAll(nodes => nodes.forEach(node => node.open = false));
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `${output}/${theme}-${width}.png` });
      report.checks.push(`${theme}/${width}: five requests, keyboard expansion, all expanded accessibility, no horizontal overflow`);
    }
  }
  await visit('/product/backlog#b09');
  await expect(page.locator('#b09 h3')).toBeInViewport();
  await page.locator('#b09 summary').click();
  const sourceHref = await page.locator('#b04').getByRole('link', { name: 'Matriz histórica · B01–B08' }).getAttribute('href');
  const historical = await page.request.get(new URL(sourceHref, origin).toString());
  assert.equal(historical.status(), 200);
  assert.ok((await historical.text()).includes('| B08 |'));
  await page.locator('#b09').getByRole('link', { name: 'Regras e evolução do produto' }).click();
  await expect(page).toHaveURL(/\/rules#source$/);
  await expect(page.locator('[data-testid="canonical-rules"]')).toContainText('18. Backlog consolidado');
  report.checks.push('direct item anchor and canonical rules source');
  await page.setViewportSize({ width: 1440, height: 1050 });
  for (const route of ['/product/decisions', '/product/delivery']) {
    await visit(route);
    const link = page.locator('article').getByRole('link', { name: /backlog e evoluções/ });
    await link.click();
    await expect(page.locator('h1')).toHaveText('Backlog e evoluções');
    await page.goBack();
    await expect(page).toHaveURL(origin + route);
    report.checks.push(`${route}: article link and browser back`);
  }
  await visit('/');
  await page.getByRole('navigation', { name: 'Documentação' }).getByRole('link', { name: 'Backlog e evoluções', exact: true }).click();
  await expect(page.locator('main')).toBeFocused();
  await expect(page.getByRole('navigation', { name: 'Continuar leitura' }).getByRole('link', { name: /Anterior.*Entrega atual/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Continuar leitura' }).getByRole('link', { name: /Próximo.*Construção com IA/ })).toBeVisible();
  report.checks.push('sidebar, route focus and reading sequence');
  await page.setViewportSize({ width: 390, height: 844 });
  await visit('/product/backlog');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('navigation', { name: 'Documentação' }).getByRole('link', { name: 'Entrega atual', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('navigation', { name: 'Documentação' }).getByRole('link', { name: 'Backlog e evoluções', exact: true }).click();
  await page.locator('.docs-mobile-toc summary').click();
  await page.locator('.docs-mobile-toc').getByRole('link', { name: 'Outras oportunidades recuperadas' }).click();
  await expect(page).toHaveURL(/#outras-oportunidades$/);
  await expect(page.locator('#outras-oportunidades h2')).toBeInViewport();
  report.checks.push('mobile menu and chapter anchors');
  for (const route of ['/product/overview', '/product/journey', '/product/traceability', '/engineering/process', '/apresentacao/decisoes']) {
    await visit(route);
    report.checks.push(`regression: ${route}`);
  }
  assert.deepEqual(report.errors, []);
  report.passed = true;
} finally {
  await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
console.log(JSON.stringify(report, null, 2));
