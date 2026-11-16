import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
const baseline = resolve('output/backlog-pages/baseline');
const expected = '2f5c11229efcbc54ec8bc89424fe9bd7f6464ea8';
const previous = JSON.parse(await readFile(resolve(baseline, 'release.json'), 'utf8'));
assert.equal(previous.revision, expected);
const appsRevision = previous.preservedAppsRevision ?? previous.retainedAppsRevision ?? expected;
const live = await fetch('https://chama-portfolio.vercel.app/release.json').then(r => r.json());
assert.equal(live.revision, expected, 'Public revision changed; reconcile before building.');
const destination = resolve('output/portfolio');
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(baseline, destination, { recursive: true });
const docsOutput = resolve('output/central-build');
await rm(docsOutput, { recursive: true, force: true });
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--config', 'apps/docs/vite.config.ts'], {
  stdio: 'inherit', env: { ...process.env, VITE_PUBLIC_DEMO: 'true', CHAMA_BUILD_BASE: '/', CHAMA_OUTPUT_DIR: docsOutput }
});
for (const name of await readdir(docsOutput)) {
  if (name !== 'kit') await cp(resolve(docsOutput, name), resolve(destination, name), { recursive: true });
}
async function manifest(dir, prefix='') {
  const result = {};
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) Object.assign(result, await manifest(resolve(dir, entry.name), name + '/'));
    else result[name] = createHash('sha256').update(await readFile(resolve(dir, entry.name))).digest('hex');
  }
  return result;
}
const retainedApps = {};
for (const app of ['loja', 'entregador', 'admin', 'marca']) {
  const before = await manifest(resolve(baseline, app));
  const after = await manifest(resolve(destination, app));
  assert.deepEqual(after, before, `${app} changed`);
  retainedApps[app] = { files: Object.keys(after).length, identical: true, revision: app === 'marca' ? '2d70e6a54cd7a8fc5af7834e51d7102d1a74faea' : appsRevision };
}
const kitBefore = await manifest(resolve(baseline, 'kit'));
assert.deepEqual(await manifest(resolve(destination, 'kit')), kitBefore, 'Brand kit changed');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim();
const sourceDirty = !!execFileSync('git', ['status', '--porcelain'], {encoding:'utf8'}).trim();
assert.equal(sourceDirty, false, 'Commit reviewed documentation before building.');
await writeFile(resolve(destination, 'release.json'), JSON.stringify({ revision, sourceDirty, builtAt: new Date().toISOString(), apps: previous.apps, previousCentralRevision: expected, retainedAppsRevision: previous.preservedAppsRevision ?? previous.retainedAppsRevision ?? expected, updatedApps: ['docs'], brandKit: previous.brandKit }));
await mkdir('output/backlog-pages', { recursive: true });
await writeFile('output/backlog-pages/retained-apps.json', JSON.stringify({ baseline: expected, docsRevision: revision, retainedApps, preservedPreviousDocsAssets: true, retainedKitFiles: Object.keys(kitBefore).length }, null, 2));
console.log('Central built; existing app artifacts retained and verified byte-for-byte.');
