import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const evidence = 'output/central-search';
const baseline = resolve(evidence, 'baseline-static');
const previous = JSON.parse(await readFile(resolve(baseline, 'release.json'), 'utf8'));
assert.equal(previous.revision, '2744142e366044f5310418018640b43d2b68747d');
const response = await fetch('https://chama-central.vercel.app/release.json', { cache: 'no-store' });
assert.equal(response.status, 200);
assert.deepEqual(await response.json(), previous, 'Public release changed; reconcile before building.');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
assert.equal(execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim(), '', 'Commit reviewed source before building.');

const destination = resolve('output/portfolio');
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(baseline, destination, { recursive: true });
const docsOutput = resolve('output/central-search/release-docs');
await rm(docsOutput, { recursive: true, force: true });
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--config', 'apps/docs/vite.config.ts'], {
  stdio: 'inherit',
  env: { ...process.env, VITE_PUBLIC_DEMO: 'true', CHAMA_BUILD_BASE: '/', CHAMA_OUTPUT_DIR: docsOutput },
});
for (const name of await readdir(docsOutput)) {
  if (name !== 'kit') await cp(resolve(docsOutput, name), resolve(destination, name), { recursive: true });
}
async function manifest(dir, prefix = '') {
  const result = {};
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) Object.assign(result, await manifest(resolve(dir, entry.name), name + '/'));
    else result[name] = createHash('sha256').update(await readFile(resolve(dir, entry.name))).digest('hex');
  }
  return result;
}
const assets = await manifest(resolve(destination, 'assets'));
assert.ok(Object.keys(assets).every(name => /-[A-Za-z0-9_-]{8,}\.[a-z0-9]+$/.test(name)), 'Only fingerprinted assets may receive immutable caching');
const retainedApps = {};
for (const app of ['loja', 'entregador', 'admin', 'marca']) {
  const before = await manifest(resolve(baseline, app));
  const after = await manifest(resolve(destination, app));
  assert.deepEqual(after, before, `${app} changed`);
  retainedApps[app] = { files: Object.keys(after).length, identical: true };
}
const kitBefore = await manifest(resolve(baseline, 'kit'));
assert.deepEqual(await manifest(resolve(destination, 'kit')), kitBefore, 'Brand kit changed');
const { sourceFingerprint, integratedDocumentationRevision, ...retainedMetadata } = previous;
await writeFile(resolve(destination, 'release.json'), JSON.stringify({
  ...retainedMetadata,
  revision,
  sourceDirty: false,
  builtAt: new Date().toISOString(),
  previousCentralRevision: previous.revision,
  previousDocumentationRevision: integratedDocumentationRevision,
  retainedConsumerSourceFingerprint: sourceFingerprint ?? previous.retainedConsumerSourceFingerprint,
  integratedDocumentationRevision: revision,
  updatedApps: ['docs'],
}, null, 2));
await writeFile(resolve(evidence, 'retained-apps.json'), JSON.stringify({
  previousRelease: previous,
  docsRevision: revision,
  retainedApps,
  preservedPreviousDocsAssets: true,
  retainedKitFiles: Object.keys(kitBefore).length,
}, null, 2));
console.log('Central built; all app and kit files retained byte-for-byte.');
