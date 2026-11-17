import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseline = resolve("output/presentation/baseline");
const previous = JSON.parse(
	await readFile(resolve(baseline, "release.json"), "utf8"),
);
const sources = JSON.parse(
	await readFile("docs/engineering/sources.json", "utf8"),
);
const expected = sources.sources.find((s) => s.id === "central").revision;
assert.equal(previous.revision, expected);
assert.equal(
	(
		await fetch("https://chama-portfolio.vercel.app/release.json").then((r) =>
			r.json(),
		)
	).revision,
	expected,
);
assert.equal(
	execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" }).trim(),
	"",
);
const revision = execFileSync("git", ["rev-parse", "HEAD"], {
	encoding: "utf8",
}).trim();
execFileSync(
	process.execPath,
	["tools/quality/technical-inventory.mjs", "--check"],
	{ stdio: "inherit" },
);
execFileSync(
	process.execPath,
	[
		"node_modules/vite/bin/vite.js",
		"build",
		"--config",
		"apps/docs/vite.config.ts",
	],
	{ stdio: "inherit", env: { ...process.env, VITE_PUBLIC_DEMO: "true" } },
);
const dest = resolve(".vercel/output/static");
await mkdir(dest, { recursive: true });
assert.equal((await readdir(dest)).length, 0);
await cp(baseline, dest, { recursive: true });
for (const name of await readdir("apps/docs/dist"))
	if (name !== "kit")
		await cp(resolve("apps/docs/dist", name), resolve(dest, name), {
			recursive: true,
		});
for (const app of ["loja", "entregador", "admin"])
	await cp(
		resolve(
			`/root/workspaces/chama-presentation-${app}/output/presentation/embedded`,
		),
		resolve(dest, app),
		{ recursive: true },
	);
async function manifest(dir, prefix = "") {
	const out = {};
	for (const e of await readdir(dir, { withFileTypes: true })) {
		assert(!e.isSymbolicLink());
		const name = prefix + e.name;
		if (e.isDirectory())
			Object.assign(out, await manifest(resolve(dir, e.name), `${name}/`));
		else
			out[name] = createHash("sha256")
				.update(await readFile(resolve(dir, e.name)))
				.digest("hex");
	}
	return out;
}
const retained = {};
for (const name of ["marca", "kit"]) {
	const before = await manifest(resolve(baseline, name));
	assert.deepEqual(await manifest(resolve(dest, name)), before);
	retained[name] = { files: Object.keys(before).length, identical: true };
}
const release = {
	...previous,
	revision,
	sourceDirty: false,
	builtAt: new Date().toISOString(),
	previousCentralRevision: expected,
	previousDocumentationRevision: expected,
	integratedDocumentationRevision: revision,
	updatedApps: ["docs", "loja", "entregador", "admin"],
	apiSourceRevision: sources.sources.find((s) => s.id === "api").revision,
	mockBase: "three-stores-sixty-completed-fourteen-days",
};
await writeFile(
	resolve(dest, "release.json"),
	`${JSON.stringify(release, null, 2)}\n`,
);
await writeFile(
	"output/presentation/retained.json",
	`${JSON.stringify(retained, null, 2)}\n`,
);
console.log(JSON.stringify({ revision, retained }));
