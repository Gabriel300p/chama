import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium,expect} from 'playwright/test';
import {AxeBuilder} from '@axe-core/playwright';
const origin=process.env.CHAMA_CENTRAL_ORIGIN??'http://127.0.0.1:51949';
const output=process.env.CHAMA_CENTRAL_OUTPUT??'docs/evidence/courier-finalization/central/final-local';await mkdir(output,{recursive:true});
let preview;
if (process.env.CHAMA_CENTRAL_ROOT && origin.startsWith("http://127.0.0.1:")) {
 preview=spawn(process.execPath,["node_modules/vite/bin/vite.js","preview","--config","apps/docs/vite.config.ts","--host","127.0.0.1","--port",new URL(origin).port,"--strictPort"],{env:{...process.env,CHAMA_OUTPUT_DIR:process.env.CHAMA_CENTRAL_ROOT},stdio:["ignore","pipe","inherit"]});
 for(let i=0;i<50;i++){if(await fetch(origin).then(r=>r.ok).catch(()=>false))break;await delay(100);}
}
const browser=await chromium.launch({executablePath:'/tmp/chama-architecture-browser/chrome',chromiumSandbox:true,...(origin.includes('tail323ebb')?{args:['--host-resolver-rules=MAP pure-pandora.tail323ebb.ts.net 100.64.50.73']}:{})});
const report={origin,checks:[],axe:[],errors:[]};
try{
 const c=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});const p=await c.newPage();p.on('pageerror',e=>report.errors.push(e.message));
 await p.goto(origin+'/engineering/entregador',{waitUntil:'domcontentloaded'});await expect(p.getByRole('heading',{name:'Uma conversa. Um estado confiável.',exact:true})).toBeVisible();await expect(p.locator('.document-code')).toHaveCount(6);await expect(p.locator('.courier-audit-figures img')).toHaveCount(2);
 for(const theme of ['light','dark']){
  const toggle=p.getByRole('switch',{name:'Tema escuro',exact:true});if((await toggle.getAttribute('aria-checked'))!==(theme==='dark'?'true':'false'))await toggle.click();
  for(const width of [1440,390,320]){await p.setViewportSize({width,height:1000});await expect(p.locator('h1')).toBeVisible();assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+theme+width);if(width!==320){await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`${output}/engineering-${theme}-${width}.png`});}}
  const axe=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();report.axe.push({label:`engineering ${theme}`,violations:axe.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});assert.equal(axe.violations.length,0);
 }
 report.checks.push('full audit, six literal code blocks and visual before/after in both themes, at 320/390/1440px without document overflow');
 const evidence=p.getByRole('link',{name:'Amostras comparadas de performance',exact:true});const metric=await p.evaluate(async href=>{const r=await fetch(new URL(href,location.href));return {status:r.status,data:await r.json()};},await evidence.getAttribute('href'));assert.equal(metric.status,200);assert.equal(metric.data.volumes.length,3);report.checks.push('performance JSON evidence is downloadable and contains three volumes');
 await p.goto(origin+'/design/evolution/entregador',{waitUntil:'domcontentloaded'});await expect(p.getByRole('heading',{name:'Evolução do Entregador',exact:true})).toBeVisible();await expect(p.getByRole('heading',{name:'07 / Confiar no estado',exact:true})).toBeVisible();report.checks.push('seventh milestone and current integrated revision preserve the visual archive');
 for(const path of ['/','/brand','/product/delivery','/engineering/architecture','/product/backlog','/product/backlog/notificacoes-push','/product/backlog/chat-com-ia','/components','/components/contact-detail','/components/data-table']){await p.goto(origin+path,{waitUntil:'domcontentloaded'});await expect(p.locator('h1')).toBeVisible();await expect(p.getByRole('heading',{name:'Página não encontrada',exact:true})).toHaveCount(0);report.checks.push('preserved '+path);}
 assert.deepEqual(report.errors,[]);
}finally{await writeFile(output+'/report.json',JSON.stringify(report,null,2)+'\n');await browser.close();preview?.kill("SIGTERM");}
