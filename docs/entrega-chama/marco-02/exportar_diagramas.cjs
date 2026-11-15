/** Exporta os originais pelo protocolo oficial do editor draw.io, sem instalar plugins. */
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { createRequire } = require('node:module');
const repoRequire = createRequire(path.resolve(__dirname, '../../../package.json'));
const { chromium } = repoRequire('playwright');
const root = __dirname;
const qaRoot = path.resolve(root, '../../../output/playwright/chama-marco-02');
fs.mkdirSync(qaRoot, {recursive:true});
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'diagramas.json'), 'utf8'));

async function main() {
  const hostHtml = `<!doctype html><meta charset="utf-8"><title>Validação draw.io · Chama</title>
  <style>body{font:18px Arial;padding:40px}</style>
  <script>window.events=[];addEventListener('message',e=>{if(e.origin!=='https://app.diagrams.net')return;try{events.push(JSON.parse(e.data))}catch{}});window.send=a=>window.editor.postMessage(JSON.stringify(a),'https://app.diagrams.net');</script>
  <button onclick="window.editor=window.open('https://app.diagrams.net/?embed=1&proto=json&spin=1&ui=min&libraries=1&noSaveBtn=1&noExitBtn=1&lang=pt')">Abrir editor para validação</button>`;
  const server = http.createServer((req,res) => {res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});res.end(hostHtml);});
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:false,chromiumSandbox:true});
  const page = await browser.newPage({viewport:{width:1760,height:1240}});
  const report = {scope:'Abertura e exportação reais no editor draw.io; não é teste funcional do aplicativo', browser:'Google Chrome, sandbox habilitado', pages:[], errors:[]};
  page.on('pageerror', e => report.errors.push(e.message));
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}`, {waitUntil:'domcontentloaded'});
    const [editorPage] = await Promise.all([page.waitForEvent('popup'),page.getByRole('button').click()]);
    await editorPage.waitForLoadState('domcontentloaded');
    console.log('Aguardando editor draw.io');
    try {await page.waitForFunction(() => window.events.some(e => e.event === 'init'), null, {timeout:60000});}
    catch(e) {await page.screenshot({path:path.join(qaRoot,'diagnostico-editor.png')});console.log(JSON.stringify({frames:page.frames().map(f=>f.url()),events:await page.evaluate(()=>window.events)}));throw e;}
    for (const d of manifest.diagrams) {
      console.log('Exportando '+d.key);
      const xml = fs.readFileSync(path.join(root,d.source),'utf8');
      await page.evaluate(xml => { window.events=[]; window.send({action:'load',xml,title:'Chama · Marco 02',autosave:0}); },xml);
      await page.waitForFunction(() => window.events.some(e => e.event === 'load'),null,{timeout:30000});
      await page.evaluate(() => window.send({action:'fit',border:20,maxScale:1}));
      await editorPage.screenshot({path:path.join(qaRoot,d.key+'-editor.png')});
      await page.evaluate(() => {window.events=[];window.send({action:'export',format:'xmlsvg',border:0,scale:1,background:'#FFFFFF',theme:'light'});});
      await page.waitForFunction(() => window.events.some(e => e.event === 'export'),null,{timeout:45000});
      const result = await page.evaluate(() => window.events.find(e => e.event === 'export'));
      if (!result.data) throw new Error('Editor não retornou SVG: '+d.key);
      const comma = result.data.indexOf(',');
      const svg = result.data.slice(0,comma).includes('base64') ? Buffer.from(result.data.slice(comma+1),'base64').toString('utf8') : decodeURIComponent(result.data.slice(comma+1));
      if (!svg.includes('content=') || !svg.includes('<svg')) throw new Error('SVG sem XML editável: '+d.key);
      fs.writeFileSync(path.join(root,'exports',d.key+'.drawio.svg'),svg);
      report.pages.push({key:d.key,loaded:true,exportedBy:'draw.io JSON embed protocol / xmlsvg',embeddedXml:true,svgBytes:Buffer.byteLength(svg)});
    }
    report.books=[];
    for (const category of [...new Set(manifest.diagrams.map(d=>d.category))]) {
      const book=fs.readFileSync(path.join(root,'originais',category+'.drawio'),'utf8');
      await page.evaluate(xml=>{window.events=[];window.send({action:'load',xml,autosave:0});},book);
      await page.waitForFunction(()=>window.events.some(e=>e.event==='load'),null,{timeout:30000});
      await page.evaluate(()=>{window.events=[];window.send({action:'export',format:'xml'});});
      await page.waitForFunction(()=>window.events.some(e=>e.event==='export'),null,{timeout:30000});
      const roundtrip=await page.evaluate(()=>window.events.find(e=>e.event==='export'));
      fs.writeFileSync(path.join(qaRoot,category+'-roundtrip.drawio'),roundtrip.xml);
      report.books.push({category,loaded:true,xmlBytes:Buffer.byteLength(roundtrip.xml)});
    }
    // Os PDFs e PNGs derivam do SVG exportado pelo editor, sem redesenho intermediário.
    for (const d of manifest.diagrams) {
      const preview = await browser.newPage({viewport:{width:d.width,height:d.height},deviceScaleFactor:1.5});
      const svg = fs.readFileSync(path.join(root,'exports',d.key+'.drawio.svg'),'utf8');
      await preview.setContent(`<html lang="pt-BR"><meta charset="utf-8"><style>@page{size:${d.width}px ${d.height}px;margin:0}html,body{margin:0;width:${d.width}px;height:${d.height}px;background:white}svg{width:${d.width}px;height:${d.height}px;display:block}</style>${svg}</html>`);
      await preview.evaluate(() => document.fonts.ready);
      await preview.screenshot({path:path.join(root,'exports',d.key+'.png')});
      await preview.pdf({path:path.join(root,'exports',d.key+'.pdf'),width:d.width+'px',height:d.height+'px',printBackground:true,margin:{top:0,bottom:0,left:0,right:0}});
      await preview.close();
    }
    report.pass = report.pages.length===manifest.diagrams.length && report.errors.length===0;
    fs.writeFileSync(path.join(root,'verificacao-editor.json'),JSON.stringify(report,null,2));
    console.log(JSON.stringify(report));
  } finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
