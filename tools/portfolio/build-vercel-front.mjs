import { execFileSync } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const app = process.argv[2];
if (app !== "entregador")
	throw new Error("This release is scoped to entregador.");
execFileSync(process.execPath, ["tools/portfolio/build-front.mjs", app], {
	stdio: "inherit",
});
const stage = resolve("output/vercel", app);
await rm(stage, { recursive: true, force: true });
await mkdir(stage, { recursive: true });
await cp(resolve("output/fronts", app), resolve(stage, "public"), {
	recursive: true,
});
const config = JSON.parse(await readFile(`ops/fronts/${app}.json`, "utf8"));
await writeFile(
	resolve(stage, "vercel.json"),
	`${JSON.stringify({ ...config, installCommand: "", buildCommand: "node verify-artifact.mjs", outputDirectory: "public" }, null, 2)}\n`,
);
await writeFile(
	resolve(stage, "package.json"),
	'{"private":true,"type":"module"}\n',
);
await writeFile(
	resolve(stage, "verify-artifact.mjs"),
	`import {readFile} from 'node:fs/promises';
const release=JSON.parse(await readFile('public/release.json','utf8'));
if(release.app!=='entregador'||release.sourceDirty)throw new Error('Expected a clean, scoped Vite release');
console.log('Verified Vite release '+release.revision);
`,
);
console.log(`Vercel staging directory: ${stage}`);
