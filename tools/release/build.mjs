import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const revision = execFileSync("git", ["rev-parse", "HEAD"], {
	encoding: "utf8",
}).trim();
const sourceDirty = Boolean(
	execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" }).trim(),
);
const layout = process.env.CHAMA_RELEASE_LAYOUT ?? "all";
if (!["all", "central", "fronts"].includes(layout))
	throw new Error("Invalid release layout");
const targets =
	layout === "central"
		? ["central"]
		: layout === "fronts"
			? ["loja", "entregador", "admin", "marca"]
			: ["central", "loja", "entregador", "admin", "marca"];
for (const target of targets) {
	const destination = resolve("output/releases", target);
	await rm(destination, { recursive: true, force: true });
	await mkdir(destination, { recursive: true });
	const apps =
		target === "central"
			? ["docs", "loja", "entregador", "admin", "marca"]
			: [target];
	for (const app of apps) {
		const base = target === "central" && app !== "docs" ? `/${app}/` : "/";
		const output =
			target === "central" && app !== "docs"
				? resolve(destination, app)
				: destination;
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
					CHAMA_OUTPUT_DIR: output,
				},
			},
		);
	}
	const lock = JSON.parse(await readFile("package-lock.json", "utf8"));
	await writeFile(
		resolve(destination, "release.json"),
		JSON.stringify(
			{
				component: target,
				revision,
				sourceDirty,
				builtAt: new Date().toISOString(),
				apps,
				packageLockVersion: lock.lockfileVersion,
			},
			null,
			2,
		),
	);
	console.log(`Release built: ${target}`);
}
