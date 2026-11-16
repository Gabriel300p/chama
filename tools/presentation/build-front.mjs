import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const app = process.argv[2];
assert(["admin", "loja", "entregador"].includes(app));
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
assert.equal(
	git("status", "--porcelain"),
	"",
	"Commit the consumer before packaging.",
);
const buildBase = process.argv[3] ?? "/";
const dest = resolve(process.argv[4] ?? ".vercel/output/static");
await mkdir(dest, { recursive: true });
execFileSync(
	process.execPath,
	[
		"node_modules/vite/bin/vite.js",
		"build",
		"--config",
		`apps/${app}/vite.config.ts`,
	],
	{
		stdio: "inherit",
		env: {
			...process.env,
			VITE_PUBLIC_DEMO: "true",
			CHAMA_BUILD_BASE: buildBase,
			CHAMA_OUTPUT_DIR: dest,
		},
	},
);
const imported = JSON.parse(
	await readFile(
		"docs/evidence/presentation-base/imported-source.json",
		"utf8",
	),
);
const metadata = {
	app,
	revision: git("rev-parse", "HEAD"),
	sourceDirty: false,
	builtAt: new Date().toISOString(),
	mockBase: "three-stores-completed-history",
	previousPublishedSourceDigest:
		imported.publishedMetadata.sourceDigest ??
		imported.publishedMetadata.sourceFingerprint,
	previousPublishedRevision: imported.publishedMetadata.revision,
	completedExamples: 60,
};
await writeFile(
	resolve(dest, "release.json"),
	`${JSON.stringify(metadata, null, 2)}\n`,
);
console.log(JSON.stringify(metadata));
