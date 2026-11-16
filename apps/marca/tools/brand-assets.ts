import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** Stage approved assets from their canonical owner, never a second tracked copy. */
export function prepareBrandAssets() {
	const workspace = new URL("../../../", import.meta.url);
	const output = new URL("../.brand-assets/", import.meta.url);
	execFileSync(process.execPath, [
		fileURLToPath(new URL("tools/brand/prepare-exports.mjs", workspace)),
	]);
	rmSync(output, { recursive: true, force: true });
	mkdirSync(output, { recursive: true });
	for (const [source, destination, extension] of [
		["docs/brand/case/assets/photos/", "assets/photos/", ".webp"],
		["docs/brand/case/assets/graphics/", "assets/graphics/", ".svg"],
	] as const) {
		mkdirSync(new URL(destination, output), { recursive: true });
		for (const name of readdirSync(new URL(source, workspace))) {
			if (name.endsWith(extension)) {
				cpSync(
					new URL(source + name, workspace),
					new URL(destination + name, output),
				);
			}
		}
	}
	for (const name of [
		"logos",
		"icones",
		"fonts",
		"tokens",
		"modelos",
		"aplicacoes",
		"README.md",
		"CREDITOS.md",
		"manifest.json",
		"SHA256SUMS.txt",
		"style-guide.html",
		"style-guide.css",
		"chama-brand-kit-v2-1-1.zip",
		"chama-brand-kit-v2-1-1.zip.sha256",
	]) {
		mkdirSync(new URL("kit/", output), { recursive: true });
		cpSync(
			new URL(`docs/brand/final/${name}`, workspace),
			new URL(`kit/${name}`, output),
			{ recursive: true },
		);
	}
	return fileURLToPath(output);
}
