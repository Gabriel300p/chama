import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {createHash} from 'node:crypto';
// Inventory captured through the authenticated Vercel files API for dpl_37TRqQWAtGBnRuksQALQ4f9HVMmu.
const files=JSON.parse(await readFile('docs/evidence/chama-backlog-pages/baseline-manifest.json'));
const previous='/root/workspaces/chama-backlog-mosaic/.vercel/output/static';
const destination='output/backlog-pages/baseline';
let reused=0,downloaded=0;
const pending=[...files];
await Promise.all(Array.from({length:6},async()=>{while(pending.length){const f=pending.shift();let bytes=await readFile(resolve(previous,f.path)).catch(()=>null);if(bytes&&createHash('sha1').update(bytes).digest('hex')===f.sha1)reused++;else {const response=await fetch('https://chama-portfolio.vercel.app/'+f.path);assert.equal(response.status,200,f.path);bytes=Buffer.from(await response.arrayBuffer());assert.equal(createHash('sha1').update(bytes).digest('hex'),f.sha1,f.path);downloaded++;}const target=resolve(destination,f.path);await mkdir(dirname(target),{recursive:true});await writeFile(target,bytes)}}));
console.log(JSON.stringify({files:files.length,reused,downloaded}));
