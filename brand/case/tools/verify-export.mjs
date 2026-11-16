import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const base='http://127.0.0.1:8770/';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
try{
 const context=await browser.newContext();const page=await context.newPage();
 await page.goto(base);
 const targets=await page.locator('a[href],img[src],link[href],script[src]').evaluateAll(nodes=>[...new Set(nodes.map(n=>n.href||n.src).filter(u=>u?.startsWith(location.origin)&&!u.includes('#')))]);
 for(const url of targets){const r=await page.request.get(url);assert.ok(r.ok(),`${r.status()} ${url}`);}
 const response=await page.request.get(base+'kit/chama-brand-kit-v2-1-1.zip');
 const hash=crypto.createHash('sha256').update(await response.body()).digest('hex');
 const expected=(await readFile(new URL('../../final/chama-brand-kit-v2-1-1.zip.sha256',import.meta.url),'utf8')).split(' ')[0];assert.equal(hash,expected);
 for(const route of ['estudos/','refino-c/','historico/v1/','historico/v2/','historico/v2-1/']){const r=await page.request.get(base+route);assert.ok(r.ok(),route);}
 await page.goto(base+'kit/style-guide.html');
 await page.locator('[data-demo-primary]').click();
 assert.match(await page.locator('[data-demo-feedback]').textContent(),/Exemplo acionado/);
 assert.equal(await page.locator('.ui-input').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(18, 18, 18)');
 for(const width of [1440,390,320]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
 await page.goto(base+'kit/aplicacoes/mockups-digitais.html');await page.waitForFunction(()=>customElements.get('device-mockup'));
 assert.equal(await page.locator('device-mockup').count(),2);
 const node=page.locator('device-mockup').first();await node.evaluate(el=>el.setAttribute('screen-src','../icones/avatar-creme.png'));
 await node.locator('[data-app-screen]').evaluate(el=>el.decode());
 const report={exportedSiteLinks:targets.length,zipSha256:hash,historicalRoutes:'passed',downloadedDeviceComponent:'passed',standaloneGuide:'passed'};
 await writeFile(new URL('../verification-site-export.json',import.meta.url),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}finally{await browser.close();}
