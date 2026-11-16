import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build, version } from "esbuild";

const root = fileURLToPath(new URL("../../", import.meta.url));
const output = resolve(root, "output/api");
const git = (...args) =>
	execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
await mkdir(output, { recursive: true });
const result = await build({
	absWorkingDir: root,
	entryPoints: ["apps/api/src/main.ts"],
	outfile: resolve(output, "runtime.cjs"),
	bundle: true,
	platform: "node",
	target: "node22",
	format: "cjs",
	// Workspace imports must come from this revision, even with shared tooling deps.
	alias: {
		"@chama/domain": resolve(root, "packages/domain/src/index.ts"),
		"@chama/mock": resolve(root, "packages/mock/src/index.ts"),
		"@chama/transport/protocol": resolve(
			root,
			"packages/transport/src/protocol.ts",
		),
		"@chama/transport/push-protocol": resolve(
			root,
			"packages/transport/src/push-protocol.ts",
		),
	},
	metafile: true,
	logLevel: "warning",
});
const runtime = await readFile(resolve(output, "runtime.cjs"));
const release = {
	component: "chama-api",
	revision: git("rev-parse", "HEAD"),
	sourceDirty: git("status", "--porcelain").length > 0,
	builtAt: new Date().toISOString(),
	node: process.version,
	esbuild: version,
	format: "commonjs",
	bundledInputs: Object.keys(result.metafile.inputs).length,
	runtimeBytes: runtime.length,
	runtimeSha256: createHash("sha256").update(runtime).digest("hex"),
};
await writeFile(
	resolve(output, "release.json"),
	`${JSON.stringify(release, null, 2)}\n`,
);
console.log(JSON.stringify(release));
