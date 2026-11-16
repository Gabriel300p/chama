import { execFileSync } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const destination = resolve("output/portfolio");
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
for (const app of ["docs", "loja", "entregador", "admin"]) {
	const base = app === "docs" ? "/" : `/${app}/`;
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
				CHAMA_BUILD_BASE: base,
				CHAMA_OUTPUT_DIR:
					app === "docs" ? destination : resolve(destination, app),
			},
		},
	);
}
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
		apps: ["docs", "loja", "entregador", "admin"],
	}),
);
console.log(`Public output: ${destination}`);
