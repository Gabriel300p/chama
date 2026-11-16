import assert from "node:assert/strict";
import { cpSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const checkout = process.argv[2];
assert.ok(
	checkout && path.isAbsolute(checkout),
	"Informe o checkout absoluto do Site existente.",
);
const manifest = JSON.parse(
	readFileSync(path.join(checkout, ".openai/hosting.json"), "utf8"),
);
assert.equal(manifest.project_id, "appgprj_6afa2c862d708191973bc567ae978594");
assert.equal(manifest.static.directory, "dist");
const build = fileURLToPath(new URL("../dist/", import.meta.url));
assert.ok(
	existsSync(path.join(build, "index.html")),
	"Execute npm run build:marca primeiro.",
);
// Merge the new build: versioned downloads and historical studies keep their URLs.
cpSync(build, path.join(checkout, manifest.static.directory), {
	recursive: true,
});
console.log(
	JSON.stringify({
		project_id: manifest.project_id,
		source: build,
		destination: path.join(checkout, manifest.static.directory),
	}),
);
