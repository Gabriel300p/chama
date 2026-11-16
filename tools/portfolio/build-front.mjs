import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const app = process.argv[2];
if (!["loja", "entregador", "admin", "marca"].includes(app))
	throw new Error("Escolha loja, entregador, admin ou marca.");
const destination = resolve("output/fronts", app);
const fronts = JSON.parse(
	await readFile("packages/config/public-fronts.json", "utf8"),
);
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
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
			...(app === "loja"
				? {
						VITE_COURIER_URL: process.env.VITE_COURIER_URL ?? fronts.entregador,
					}
				: {}),
			CHAMA_BUILD_BASE: "/",
			CHAMA_OUTPUT_DIR: destination,
		},
	},
);
await writeFile(
	resolve(destination, "release.json"),
	JSON.stringify({
		revision: execFileSync("git", ["rev-parse", "HEAD"], {
			encoding: "utf8",
		}).trim(),
		sourceDirty: !!execFileSync("git", ["status", "--porcelain"], {
			encoding: "utf8",
		}).trim(),
		builtAt: new Date().toISOString(),
		app,
	}),
);
