import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const ROOT=fileURLToPath(new URL('../',import.meta.url));
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const context=await browser.newContext({viewport:{width:1440,height:1100}});
const page=await context.newPage();
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('requestfailed',request=>errors.push(request.url()+': '+request.failure()?.errorText));
const report={viewports:[],errors};
try{
  await page.goto(pathToFileURL(path.join(ROOT,'index.html')).href);
  await page.evaluate(()=>document.fonts.ready);
  const broken=await page.locator('img').evaluateAll(nodes=>nodes.filter(n=>!n.complete||!n.naturalWidth).map(n=>n.src));
  assert.deepEqual(broken,[]);
  report.fonts=await page.evaluate(()=>({bricolage:document.fonts.check('650 24px Bricolage'),manrope:document.fonts.check('400 14px Manrope')}));
  assert.ok(report.fonts.bricolage&&report.fonts.manrope);
  await page.locator('.hero').screenshot({path:path.join(ROOT,'previews/variacao.png')});
  await page.locator('.pair').nth(2).screenshot({path:path.join(ROOT,'previews/negativo.png')});
  await page.screenshot({path:path.join(ROOT,'previews/desktop.png'),fullPage:true});
  for(const width of [1440,1024,768,390,320]){
    await page.setViewportSize({width,height:900});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    assert.equal(overflow,false,'Overflow at '+width);
    report.viewports.push({width,overflow});
  }
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>scrollTo(0,0));
  await page.screenshot({path:path.join(ROOT,'previews/mobile.png'),fullPage:true});
  await page.screenshot({path:path.join(ROOT,'previews/mobile-inicio.png')});
  const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  report.accessibility=axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}));
  assert.deepEqual(report.accessibility,[]);
  for(const kind of ['atual','variacao']){
    for(const variant of ['colorido','branco']){
      const source=`assets/${kind}-simbolo-${variant}.svg`;
      await page.setViewportSize({width:256,height:256});
      await page.goto(pathToFileURL(path.join(ROOT,source)).href);
      await page.screenshot({path:path.join(ROOT,`previews/${kind}-${variant}-alpha.png`),omitBackground:true});
    }
  }
  for(const size of [16,24,32,48]){
    await page.setViewportSize({width:size,height:size});
    await page.goto(pathToFileURL(path.join(ROOT,`assets/variacao-simbolo-${size<32?'teal':'colorido'}.svg`)).href);
    await page.evaluate(()=>{document.documentElement.style.width='100vw';document.documentElement.style.height='100vh';});
    await page.screenshot({path:path.join(ROOT,`previews/variacao-${size}.png`),omitBackground:true});
  }
  assert.deepEqual(errors,[]);
  await writeFile(path.join(ROOT,'verification-browser.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report));
}finally{await browser.close();}
