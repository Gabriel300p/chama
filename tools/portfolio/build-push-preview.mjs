import { execFileSync } from "node:child_process";
import { cp, mkdir, rename, stat, symlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const revision = execFileSync("git", ["rev-parse", "HEAD"], {
	encoding: "utf8",
}).trim();
const sourceDirty = !!execFileSync("git", ["status", "--porcelain"], {
	encoding: "utf8",
}).trim();
const root = resolve("output/push-preview");
const name = `${new Date().toISOString().replace(/[:.]/g, "-")}-${revision.slice(0, 8)}`;
const destination = resolve(root, "releases", name);
await mkdir(destination, { recursive: true });
const apps = ["entregador", "loja", "admin"];
for (const app of apps) {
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
				VITE_COURIER_URL: "/entregador/",
				CHAMA_BUILD_BASE: `/${app}/`,
				CHAMA_OUTPUT_DIR: resolve(destination, app),
			},
		},
	);
	const previous = resolve(root, "current", app, "assets");
	if (
		await stat(previous)
			.then(() => true)
			.catch(() => false)
	)
		await cp(previous, resolve(destination, app, "assets"), {
			recursive: true,
			force: false,
			errorOnExist: false,
		});
}
await writeFile(
	resolve(destination, "release.json"),
	`${JSON.stringify({ revision, sourceDirty, builtAt: new Date().toISOString(), apps }, null, 2)}\n`,
);
const next = resolve(root, `.next-${process.pid}`);
await symlink(`releases/${name}`, next);
await rename(next, resolve(root, "current"));
console.log(`Push preview artifact: ${destination}`);
