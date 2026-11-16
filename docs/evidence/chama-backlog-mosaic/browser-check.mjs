import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { expect } from 'playwright/test';
import AxeBuilder from '@axe-core/playwright';
const origin=process.env.CHAMA_MOSAIC_ORIGIN??'http://127.0.0.1:4644';
const output=process.env.CHAMA_MOSAIC_OUTPUT??'output/backlog-mosaic/local';
await mkdir(output,{recursive:true});
const report={origin,observedAt:new Date().toISOString(),checks:[],audits:[],errors:[],passed:false};
const browser=await chromium.launch({executablePath:'/tmp/chama-architecture-browser/chrome',chromiumSandbox:true});
const context=await browser.newContext({viewport:{width:1440,height:1100},reducedMotion:'reduce',locale:'pt-BR'});
const page=await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));
page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).origin===origin)report.errors.push(`${r.status()} ${r.url()}`)});
async function visit(path='/product/backlog'){
 await page.goto(origin+path);
 await expect(page.locator('h1')).toHaveText('O próximo capítulo do Chama.');
 await page.evaluate(()=>document.fonts.ready);
}
async function audit(name){
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
 const violations=result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
 report.audits.push({name,violations});
 assert.deepEqual(violations,[],name);
}
try{
 await visit();
 const ids=['B10','B04','B09','B01','B06'];
 await expect(page.locator('#experiencia > article')).toHaveCount(5);
 const trigger=page.locator('[data-backlog-open="B09"]');
 await trigger.click();
 await expect(page.getByRole('dialog')).toBeVisible();
 await expect(page).toHaveURL(/#b09$/);
 await expect(page.getByRole('dialog')).toContainText('não exige solucionar o problema da entrega');
 await page.keyboard.press('Escape');
 await expect(page.getByRole('dialog')).toHaveCount(0);
 await expect(trigger).toBeFocused();
 report.checks.push('primary card, complete record, URL, Escape and focus restoration');
 for(const theme of ['light','dark']){
  await page.evaluate(t=>localStorage.setItem('chama-docs-theme',t),theme);
  for(const width of [1440,1024,768,390,320]){
   await page.setViewportSize({width,height:1100});
   await visit();
   await expect(page.locator('html')).toHaveAttribute('data-chama-theme',theme);
   for(const id of ids)await expect(page.locator(`#experiencia [data-backlog-open="${id}"]`)).toBeVisible();
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,`${theme}/${width} overflow`);
   await audit(`${theme}/${width}/gallery`);
   if(width===1440||width===390||width===320){
    await page.screenshot({path:`${output}/${theme}-${width}.png`});
    await page.locator('[data-backlog-open="B10"]').click();
    await expect(page.getByRole('dialog')).toContainText('papel da IA está em aberto');
    await audit(`${theme}/${width}/dialog`);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    await page.getByRole('button',{name:'Fechar',exact:true}).click();
    await expect(page.locator('[data-backlog-open="B10"]')).toBeFocused();
   }
   report.checks.push(`${theme}/${width}: mosaic, cards, no overflow${[1440,390,320].includes(width)?', modal and close focus':''}`);
  }
 }
 await page.setViewportSize({width:1440,height:1100});
 await visit();
 for(const id of ['B10','B04','B09','B01','B06','B02','B05','B08','V01','V02','O01','B03','B07','H01','H02']){
  const button=page.locator(`[data-backlog-open="${id}"]`);
  const group=button.locator('xpath=ancestor::details');
  if(await group.count()&&!(await group.evaluate(e=>e.open)))await group.locator('summary').click();
  await button.scrollIntoViewIfNeeded();
  const scrollBefore=await page.evaluate(()=>scrollY);
  await button.click();
  const dialog=page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  for(const label of ['Problema','Públicos envolvidos','Benefício esperado','Comportamento pretendido','Situação atual','Dependências','Perguntas para o detalhamento','Origem'])await expect(dialog.getByText(label,{exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  assert.ok(Math.abs((await page.evaluate(()=>scrollY))-scrollBefore)<2, id+' closing changed scroll');
 }
 report.checks.push('all 15 complete product records remain reachable; keyboard close restores each trigger');
 await visit('/product/backlog#v01');
 await expect(page.getByRole('dialog')).toContainText('Compreensão do fluxo');
 await page.keyboard.press('Escape');
 const validationExpanded=await page.locator('#validacao').evaluate(e=>e.open);
 await expect(page.locator(validationExpanded?'[data-backlog-open="V01"]':'#validacao > summary')).toBeFocused();
 await visit('/product/backlog#b09');
 await expect(page.getByRole('dialog')).toBeVisible();
 await page.getByRole('dialog').getByRole('link',{name:'Regras e evolução do produto'}).click();
 await expect(page).toHaveURL(/\/rules#source$/);
 await page.goBack();
 await expect(page.getByRole('dialog')).toBeVisible();
 await page.keyboard.press('Escape');
 report.checks.push('old record anchors, closed group deep link, source link, browser history');
 await visit('/product/backlog#validacao');
 await expect(page.getByRole('dialog')).toHaveCount(0);
 await expect(page.locator('#validacao > summary')).toBeInViewport();
 await visit();
 const article=page.locator('#b04');
 const visual=article.locator('[data-concept]');
 await article.scrollIntoViewIfNeeded();
 await page.evaluate(()=>document.activeElement?.blur());
 await page.mouse.move(1,1);
 await page.emulateMedia({reducedMotion:'no-preference'});
 const before=await visual.evaluate(e=>getComputedStyle(e).translate);
 await article.hover();
 await expect.poll(()=>visual.evaluate(e=>getComputedStyle(e).translate)).not.toBe(before);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect.poll(()=>visual.evaluate(e=>getComputedStyle(e).transitionProperty)).toBe('none');
 const reduced=await visual.evaluate(e=>({translate:getComputedStyle(e).translate,rotate:getComputedStyle(e).rotate,animation:getComputedStyle(e).animationName}));
 assert.ok(['none','0px','0px 0px'].includes(reduced.translate));
 assert.ok(['none','0deg'].includes(reduced.rotate));
 assert.equal(reduced.animation,'none');
 report.checks.push({motion:'subtle hover moves concept; live reduced-motion disables translation, rotation and transition',reduced});
 await visit();
 await page.locator('#validacao > summary').click();
 await page.locator('#operacao > summary').click();
 await page.locator('#historico > summary').click();
 await audit('all secondary groups expanded');
 await page.locator('[data-backlog-open="B04"]').click();
 await page.screenshot({path:`output/backlog-mosaic/detail.png`});
 await page.keyboard.press('Escape');
 for(const route of ['/product/decisions','/product/delivery']){
  await page.goto(origin+route);
  await page.locator('article').getByRole('link',{name:/backlog e evoluções/}).click();
  await expect(page.locator('h1')).toHaveText('O próximo capítulo do Chama.');
 }
 for(const route of ['/','/brand/movimento','/apresentacao/decisoes']){
  await page.goto(origin+route);
  await expect(page.locator('h1')).toHaveCount(1);
 }
 assert.deepEqual(report.errors,[]);
 report.passed=true;
}finally{
 await writeFile(`${output}/report.json`,JSON.stringify(report,null,2));
 await browser.close();
}
console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,audits:report.audits.length,errors:report.errors}));
