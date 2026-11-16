import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {expect} from 'playwright/test';
import AxeBuilder from '@axe-core/playwright';
const origin=process.env.CHAMA_PAGES_ORIGIN??'http://127.0.0.1:4666';
const output=process.env.CHAMA_PAGES_OUTPUT??'output/backlog-pages/local';
const source=await readFile('apps/docs/src/content/backlog-routes.ts','utf8');
const routes=[...source.matchAll(/id:\s*"([^"]+)",\s*slug:\s*"([^"]+)",\s*label:\s*"([^"]+)"/g)].map(([,id,slug,label])=>({id,slug,label}));
assert.equal(routes.length,15);
await mkdir(output,{recursive:true});
const report={origin,at:new Date().toISOString(),checks:[],audits:[],geometry:[],errors:[],passed:false};
const browser=await chromium.launch({executablePath:'/tmp/chama-architecture-browser/chrome',chromiumSandbox:true});
const context=await browser.newContext({viewport:{width:1440,height:1100},reducedMotion:'reduce',locale:'pt-BR'});
const page=await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));
page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).origin===origin)report.errors.push(`${r.status()} ${r.url()}`)});
async function visit(path='/product/backlog'){
 await page.goto(origin+path);
 await expect(page.locator('h1')).toHaveCount(1);
 await page.evaluate(()=>document.fonts.ready);
}
async function geometry(name){
 const result=await page.evaluate(()=>{
  const selectors=['[data-backlog-container]','.docs-breadcrumbs','.docs-footer','.docs-pagination'];
  const boxes=selectors.map(s=>{const r=document.querySelector(s).getBoundingClientRect();return {selector:s,left:r.left,right:r.right,width:r.width}});
  return {boxes,overflow:document.documentElement.scrollWidth>innerWidth+1};
 });
 assert.equal(result.overflow,false,name+' overflow');
 for(const b of result.boxes) {assert.ok(Math.abs(b.left-result.boxes[0].left)<=1,name+' left '+b.selector);assert.ok(Math.abs(b.right-result.boxes[0].right)<=1,name+' right '+b.selector)}
 if(name.includes('1920'))assert.equal(result.boxes[0].width,1100);
 report.geometry.push({name,...result});
}
async function audit(name){
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
 const violations=result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,failure:n.failureSummary}))}));
 report.audits.push({name,violations});assert.deepEqual(violations,[],name);
}
try {
 await visit();
 if(!process.env.CHAMA_PAGES_INTERACTION_ONLY) {
 for(const width of [320,390,768,1024,1440,1920]){
  await page.setViewportSize({width,height:1100});await visit();await geometry(`gallery/${width}`);
  if(width===1440)await page.screenshot({path:`${output}/mosaic.png`,fullPage:true});
 }
 for(const theme of ['light','dark']){
  await page.evaluate(t=>localStorage.setItem('chama-docs-theme',t),theme);
  await page.setViewportSize({width:theme==='light'?1440:390,height:1100});
  for(const [index,route] of routes.entries()){
   await visit('/product/backlog/'+route.slug);
   await expect(page.locator('[data-concept-screen]')).toHaveAttribute('data-concept-screen',route.id);
   await expect(page.locator('html')).toHaveAttribute('data-chama-theme',theme);
   await expect(page).toHaveTitle(route.label+' · Chama');
   await expect(page.getByRole('dialog')).toHaveCount(0);
   await expect(page.locator('.docs-nav [aria-current="page"]')).toHaveText('Backlog e evoluções');
   await expect(page.locator('.docs-breadcrumbs')).toContainText('Backlog e evoluções');
   const reading=page.locator('.docs-pagination a');
   await expect(reading.first()).toHaveAttribute('href',index===0?'/product/backlog':'/product/backlog/'+routes[index-1].slug);
   await expect(reading.last()).toHaveAttribute('href',index===routes.length-1?'/product/backlog':'/product/backlog/'+routes[index+1].slug);
   await geometry(`${route.id}/${theme}`);await audit(`${route.id}/${theme}`);
   await page.screenshot({path:`${output}/${route.id}-${theme}.png`,fullPage:true});
   await page.getByText('Ficha e pontos em aberto',{exact:true}).click();
   for(const label of ['Problema','Públicos envolvidos','Benefício esperado','Comportamento pretendido','Situação atual','Dependências','Perguntas para o detalhamento','Origem'])await expect(page.locator('dt').getByText(label,{exact:true})).toBeVisible();
   report.checks.push(`${route.id}/${theme}: direct page, unique scene, title, breadcrumb, parent, neighbors, complete record`);
  }
 }
 await page.setViewportSize({width:1920,height:1100});
 await visit('/product/backlog/chat-com-ia');await geometry('detail/1920');
 await page.setViewportSize({width:320,height:1100});
 for(const route of routes.slice(0,5)){await visit('/product/backlog/'+route.slug);await geometry(`${route.id}/320`)}
 }
 await page.setViewportSize({width:1440,height:1100});
 await visit();
 for(const route of routes){
  const trigger=page.locator(`[data-backlog-open="${route.id}"]`);
  const group=trigger.locator('xpath=ancestor::details');
  if(await group.count()&&!(await group.evaluate(e=>e.open)))await group.locator('summary').click();
  await trigger.scrollIntoViewIfNeeded();const scroll=await page.evaluate(()=>scrollY);
  await trigger.click();await expect(page.locator('[data-concept-screen]')).toHaveAttribute('data-concept-screen',route.id);
  await page.getByRole('link',{name:'Voltar ao mosaico',exact:true}).click();
  await expect(trigger).toBeFocused();assert.ok(Math.abs(await page.evaluate(()=>scrollY)-scroll)<2,route.id+' return scroll');
  if(await group.count())assert.equal(await group.evaluate(e=>e.open),true);
 }
 report.checks.push('all 15 gallery links, top return, expanded groups, scroll and focus');
 const trigger=page.locator('[data-backlog-open="B09"]');await trigger.scrollIntoViewIfNeeded();
 const scroll=await page.evaluate(()=>scrollY);await trigger.click();await page.goBack();await expect(trigger).toBeFocused();assert.ok(Math.abs(await page.evaluate(()=>scrollY)-scroll)<2,'browser back scroll');
 await page.goForward();await expect(page.locator('[data-concept-screen]')).toHaveAttribute('data-concept-screen','B09');
 await page.reload();await expect(page.locator('[data-concept-screen]')).toHaveAttribute('data-concept-screen','B09');
 for(const route of routes){await visit('/product/backlog#'+route.id.toLowerCase());await expect(page).toHaveURL(origin+'/product/backlog/'+route.slug)}
 await visit('/product/backlog#validacao');await expect(page).toHaveURL(/#validacao$/);await expect(page.locator('h1')).toHaveText('O próximo capítulo do Chama.');
 await visit('/product/backlog/nao-existe');await expect(page.locator('h1')).toHaveText('Página não encontrada');
 await visit('/product/backlog');await page.emulateMedia({reducedMotion:'no-preference'});await page.locator('[data-backlog-open="B10"]').hover();
 await page.waitForTimeout(350);
 const motion=await page.locator('[data-backlog-id="B10"] > div').first().evaluate(e=>getComputedStyle(e).transform);
 await page.emulateMedia({reducedMotion:'reduce'});
 const reduced=await page.locator('[data-backlog-id="B10"] > div').first().evaluate(e=>({transform:getComputedStyle(e).transform,translate:getComputedStyle(e).translate,rotate:getComputedStyle(e).rotate,duration:getComputedStyle(e).transitionDuration}));
 assert.equal(reduced.transform,'none');assert.ok(['none','0px'].includes(reduced.translate));assert.ok(['none','0deg'].includes(reduced.rotate));
 report.checks.push({navigation:'browser back/forward, reload, 15 legacy IDs, group hash, unknown slug',motion,reduced});
 assert.deepEqual(report.errors,[]);report.passed=true;
} finally {await writeFile(`${output}/report.json`,JSON.stringify(report,null,2));await browser.close()}
console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,audits:report.audits.length,geometry:report.geometry.length,errors:report.errors}));
