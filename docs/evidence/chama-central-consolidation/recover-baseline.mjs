import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {createHash} from 'node:crypto';
// Inventory from authenticated files API: dpl_3eT1qSDkfsXnzyd9gbPKgFkgaKuk.
const files=JSON.parse(await readFile('docs/evidence/chama-central-consolidation/baseline-manifest.json'));
let reused=0,downloaded=0;const pending=[...files];
await Promise.all(Array.from({length:6},async()=>{while(pending.length){const f=pending.shift();let bytes=await readFile(resolve('/root/workspaces/chama-backlog-pages/.vercel/output/static',f.path)).catch(()=>null);if(bytes&&createHash('sha1').update(bytes).digest('hex')===f.sha1)reused++;else{const r=await fetch('https://chama-portfolio.vercel.app/'+f.path);assert.equal(r.status,200,f.path);bytes=Buffer.from(await r.arrayBuffer());assert.equal(createHash('sha1').update(bytes).digest('hex'),f.sha1,f.path);downloaded++;}const target=resolve('output/central-consolidation/baseline',f.path);await mkdir(dirname(target),{recursive:true});await writeFile(target,bytes)}}));
console.log(JSON.stringify({files:files.length,reused,downloaded}));
