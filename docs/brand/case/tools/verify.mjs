import assert from 'node:assert/strict';
import {writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.CHAMA_CASE_URL||'http://127.0.0.1:8768/case/';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const context=await browser.newContext({viewport:{width:1440,height:1050}});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure()?.errorText));
const report={url:base,viewports:[],errors};
await mkdir(path.join(root,'previews'),{recursive:true});
try{
 await page.goto(base,{waitUntil:'networkidle'});
 await page.locator('img').evaluateAll(images=>images.forEach(i=>i.loading='eager'));
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
 report.fonts=await page.evaluate(()=>({bricolage:document.fonts.check('650 40px Bricolage'),manrope:document.fonts.check('400 16px Manrope')}));
 assert.ok(Object.values(report.fonts).every(Boolean));
 report.sceneCount=await page.locator('.applications figure').count();assert.equal(report.sceneCount,8);
 report.placeholderCount=await page.locator('device-mockup [data-screen-slot]').count();assert.equal(report.placeholderCount,2);
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:1000});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  assert.equal(overflow,false,`Overflow at ${width}`);report.viewports.push({width,overflow});
 }
 await page.setViewportSize({width:1440,height:1050});
 await page.screenshot({path:path.join(root,'previews/desktop.png'),fullPage:true});
 for(const [name,selector] of [['opening','.hero'],['brand','#marca'],['applications','.device-pair'],['merch','.application-pair'],['dark-guide','#guia-escuro']]){
  const element=page.locator(selector);if(await element.count())await element.first().screenshot({path:path.join(root,`previews/${name}.png`)});
 }
 for(const variant of ['phone','tablet']){
  const node=page.locator(`device-mockup[data-device="${variant}"]`);
  await node.evaluate(el=>{el.setAttribute('screen-src',new URL('../final/icones/avatar-creme.png',location.href).href);el.setAttribute('screen-alt','Imagem de teste de substituição');});
  await node.locator('[data-app-screen]').evaluate(i=>i.decode());
  const fits=await node.evaluate(el=>{const slot=el.querySelector('[data-screen-slot]').getBoundingClientRect();const image=el.querySelector('[data-app-screen]').getBoundingClientRect();return Math.abs(slot.width-image.width)<1&&Math.abs(slot.height-image.height)<1;});
  assert.ok(fits,`Screen replacement failed: ${variant}`);
  await node.evaluate(el=>el.removeAttribute('screen-src'));
  assert.equal(await node.locator('[data-app-screen]').count(),0);
 }
 report.screenReplacement='passed for phone and tablet; originals restored';
 report.mode=await page.evaluate(()=>({scheme:getComputedStyle(document.documentElement).colorScheme,background:getComputedStyle(document.body).backgroundColor}));
 assert.equal(report.mode.scheme,'dark');assert.equal(report.mode.background,'rgb(18, 18, 18)');
 const primary=page.locator('[data-demo-primary]');await primary.click();
 assert.match(await page.locator('[data-demo-feedback]').textContent(),/Exemplo acionado/);
 const secondary=page.locator('[data-demo-secondary]');await secondary.click();
 assert.equal(await secondary.getAttribute('aria-expanded'),'true');assert.ok(await page.locator('[data-demo-details]').isVisible());
 await secondary.click();assert.equal(await secondary.getAttribute('aria-expanded'),'false');
 await page.keyboard.press('Tab');await primary.focus();assert.equal(await primary.evaluate(el=>getComputedStyle(el).outlineWidth),'2px');
 assert.ok(await page.locator('.ui-state-strip button:disabled').isDisabled());
 assert.equal(await page.locator('img[src*="assets/photos/"]').count(),4);
 report.uiGuide={primaryAction:'passed',contextDisclosure:'passed',keyboardFocus:'2px',disabledState:'passed'};
 const targets=await page.locator('a[href],img[src],link[href],script[src]').evaluateAll(nodes=>[...new Set(nodes.map(n=>n.href||n.src).filter(u=>u&&u.startsWith(location.origin)&&!u.includes('#')&&!u.endsWith('.zip'))) ]);
 report.links=[];
 for(const url of targets){const response=await page.request.get(url);assert.equal(response.ok(),true,`${response.status()} ${url}`);report.links.push({path:new URL(url).pathname,status:response.status()});}
 const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
 report.accessibility={violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(root,'previews/mobile.png'),fullPage:true});
 await page.screenshot({path:path.join(root,'previews/mobile-opening.png')});
 await page.locator('#kit').screenshot({path:path.join(root,'previews/mobile-kit.png')});
 await writeFile(path.join(root,'verification-browser.json'),JSON.stringify(report,null,2)+'\n');
 assert.deepEqual(report.accessibility.violations,[],'Accessibility violations');assert.deepEqual(errors,[]);
 console.log(JSON.stringify({viewports:report.viewports,fonts:report.fonts,sceneCount:report.sceneCount,screenReplacement:report.screenReplacement,links:report.links.length,accessibility:report.accessibility,errors}));
}finally{await browser.close();}
