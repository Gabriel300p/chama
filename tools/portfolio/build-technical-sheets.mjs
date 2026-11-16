import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// Only a verified, already-published static artifact may supply the retained apps.
const baseline = resolve(
	process.env.CHAMA_TECHNICAL_BASELINE ?? "output/technical-sheets/baseline",
);
const previous = JSON.parse(
	await readFile(resolve(baseline, "release.json"), "utf8"),
);
const sources = JSON.parse(
	await readFile("docs/engineering/sources.json", "utf8"),
);
const expected = sources.sources.find(
	(source) => source.id === "central",
).revision;
assert.equal(previous.revision, expected);
const live = await fetch(
	"https://chama-portfolio.vercel.app/release.json",
).then((response) => response.json());
assert.equal(
	live.revision,
	expected,
	"Public Central changed: reconcile its source and artifact before publishing.",
);
const revision = execFileSync("git", ["rev-parse", "HEAD"], {
	encoding: "utf8",
}).trim();
assert.equal(
	execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" }).trim(),
	"",
	"Commit reviewed changes before packaging.",
);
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
const destination = resolve(".vercel/output/static");
await mkdir(destination, { recursive: true });
assert.equal(
	(await readdir(destination)).length,
	0,
	"Use a fresh output directory; do not mix deployment attempts.",
);
await cp(baseline, destination, { recursive: true });
for (const name of await readdir("apps/docs/dist"))
	if (name !== "kit")
		await cp(resolve("apps/docs/dist", name), resolve(destination, name), {
			recursive: true,
		});
async function manifest(directory, prefix = "") {
	const result = {};
	for (const entry of await readdir(directory, { withFileTypes: true })) {
		assert.ok(
			!entry.isSymbolicLink(),
			"Static artifacts must not contain symlinks.",
		);
		const name = prefix + entry.name;
		if (entry.isDirectory())
			Object.assign(
				result,
				await manifest(resolve(directory, entry.name), `${name}/`),
			);
		else
			result[name] = createHash("sha256")
				.update(await readFile(resolve(directory, entry.name)))
				.digest("hex");
	}
	return result;
}
const retained = {};
for (const name of ["loja", "entregador", "admin", "marca", "kit"]) {
	const before = await manifest(resolve(baseline, name));
	const after = await manifest(resolve(destination, name));
	assert.deepEqual(after, before, `${name} changed`);
	retained[name] = { files: Object.keys(after).length, identical: true };
}
const release = {
	...previous,
	revision,
	sourceDirty: false,
	builtAt: new Date().toISOString(),
	previousCentralRevision: expected,
	previousDocumentationRevision: expected,
	integratedDocumentationRevision: revision,
	updatedApps: ["docs"],
	technicalSheets: 1,
	apiSourceRevision: sources.sources.find((source) => source.id === "api")
		.revision,
};
await writeFile(resolve(destination, "release.json"), JSON.stringify(release));
// The same release is available to local Vite preview during artifact validation.
await writeFile("apps/docs/dist/release.json", JSON.stringify(release));
await mkdir("output/technical-sheets", { recursive: true });
await writeFile(
	"output/technical-sheets/retained.json",
	`${JSON.stringify({ revision, baselineRevision: expected, retained, oldAssetsPreserved: true }, null, 2)}\n`,
);
console.log(JSON.stringify({ revision, retained, destination }));
