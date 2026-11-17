import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const cwd = fileURLToPath(new URL("../../", import.meta.url)).replace(
	/\/$/,
	"",
);
process.chdir(cwd);
const revision = execFileSync(
	"git",
	["rev-parse", process.env.CHAMA_ARCHITECTURE_REFERENCE ?? "912d03e^{commit}"],
	{ encoding: "utf8" },
).trim();
const files = execFileSync("git", ["ls-tree", "-r", "--name-only", revision], {
	encoding: "utf8",
})
	.trim()
	.split("\n")
	.filter((p) => p.startsWith("packages/") && /\.(tsx?|json)$/.test(p));
const originals = new Map(
	files.map((p) => [
		`${cwd}/${p}`,
		execFileSync("git", ["show", `${revision}:${p}`], {
			encoding: "utf8",
			maxBuffer: 10000000,
		}),
	]),
);
const config = ts.readConfigFile(
	`${cwd}/packages/config/tsconfig.base.json`,
	ts.sys.readFile,
).config;
const options = ts.convertCompilerOptionsFromJson(
	config.compilerOptions,
	cwd,
).options;
function program(before) {
	const host = ts.createCompilerHost(options);
	const read = host.readFile;
	const exists = host.fileExists;
	if (before) {
		host.readFile = (p) => originals.get(p) ?? read(p);
		host.fileExists = (p) => originals.has(p) || exists(p);
	}
	return ts.createProgram(
		(before
			? files
			: execFileSync(
					"rg",
					["--files", "packages", "-g", "*.ts", "-g", "*.tsx"],
					{ encoding: "utf8" },
				)
					.trim()
					.split("\n")
		)
			.filter((p) => /\.tsx?$/.test(p))
			.map((p) => `${cwd}/${p}`),
		options,
		host,
	);
}
const old = program(true),
	current = program(false),
	oldChecker = old.getTypeChecker(),
	newChecker = current.getTypeChecker();
const contracts = [];
for (const packageFile of files.filter((p) =>
	/^packages\/[^/]+\/package.json$/.test(p),
)) {
	const a = JSON.parse(originals.get(`${cwd}/${packageFile}`)),
		b = JSON.parse(fs.readFileSync(packageFile));
	for (const [entry, from] of Object.entries(a.exports ?? {})) {
		const to = b.exports?.[entry];
		if (
			typeof from !== "string" ||
			typeof to !== "string" ||
			!/\.tsx?$/.test(from)
		)
			continue;
		const base = path.dirname(packageFile);
		const prior = old.getSourceFile(
			`${cwd}/${base}/${from.replace(/^.\//, "")}`,
		);
		const next = current.getSourceFile(
			`${cwd}/${base}/${to.replace(/^.\//, "")}`,
		);
		if (!prior || !next) {
			contracts.push({
				package: a.name,
				entry,
				error: "source missing in checker",
			});
			continue;
		}
		const names = (checker, source) =>
			checker
				.getExportsOfModule(checker.getSymbolAtLocation(source))
				.map((s) => s.name)
				.sort();
		const previous = names(oldChecker, prior),
			present = names(newChecker, next);
		contracts.push({
			package: a.name,
			entry,
			before: previous.length,
			after: present.length,
			removed: previous.filter((n) => !present.includes(n)),
			added: present.filter((n) => !previous.includes(n)),
		});
	}
	const removedPaths = Object.keys(a.exports ?? {}).filter(
		(key) => !(key in b.exports),
	);
	if (removedPaths.length) contracts.push({ package: a.name, removedPaths });
}
const assets = execFileSync(
	"git",
	["ls-tree", "-r", revision, "apps/entregador/src/assets"],
	{ encoding: "utf8" },
)
	.trim()
	.split("\n")
	.filter(Boolean)
	.map((line) => {
		const match = line.match(/^\d+ blob ([a-f0-9]+)\t(.+)$/);
		const [, originalHash, from] = match;
		const to = from.replace(
			"apps/entregador/src/assets/",
			"packages/assets/src/courier/",
		);
		const hash = execFileSync("git", ["hash-object", to], {
			encoding: "utf8",
		}).trim();
		return { from, to, hash, unchanged: originalHash === hash };
	});
const report = { revision, contracts, assets };
fs.mkdirSync("output/architecture", { recursive: true });
fs.writeFileSync(
	"output/architecture/contracts-and-assets.json",
	JSON.stringify(report, null, 2),
);
const failures = contracts.filter(
	(c) => c.error || c.removed?.length || c.removedPaths?.length,
);
console.log(
	JSON.stringify({
		publicEntries: contracts.length,
		failures,
		movedAssets: assets.length,
		assetMismatches: assets.filter((a) => !a.unchanged),
	}),
);
if (failures.length || assets.some((a) => !a.unchanged)) process.exitCode = 1;
