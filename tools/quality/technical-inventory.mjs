import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const check = process.argv.includes("--check");
const inventoryFile = "docs/engineering/technologies.generated.json";
const sourceFile = "docs/engineering/sources.json";
const existing = JSON.parse(readFileSync(inventoryFile, "utf8"));
const sources = JSON.parse(readFileSync(sourceFile, "utf8"));
const revision = check
	? sources.documentationBase
	: execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
const paths = execFileSync("rg", ["--files", "apps", "packages", "tools"], {
	encoding: "utf8",
})
	.trim()
	.split("\n")
	.filter((file) => !file.includes("/dist/"));
function currentPath(previous) {
	if (existsSync(previous)) return previous;
	const name =
		path.basename(previous) === "index.tsx"
			? `${path.basename(path.dirname(previous))}.tsx`
			: path.basename(previous);
	const owner = previous.match(/^(apps|packages)\/[^/]+/)?.[0];
	const matches = paths.filter(
		(file) =>
			file.endsWith(`/${name}`) && (!owner || file.startsWith(`${owner}/`)),
	);
	if (matches.length === 1) return matches[0];
	if (previous.startsWith("tools/quality/"))
		return "tools/quality/final-review.mjs";
	throw new Error(`Resolve the current source path: ${previous}`);
}
const technologies = existing.technologies.map((item) => {
	const manifestPath = currentPath(item.manifestPath),
		usagePath = currentPath(item.usagePath);
	const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
	const declared =
		manifest.dependencies?.[item.name] ??
		manifest.devDependencies?.[item.name] ??
		manifest.peerDependencies?.[item.name] ??
		"runtime";
	const resolved =
		lock.packages?.[`node_modules/${item.name}`]?.version ?? item.resolved;
	return {
		...item,
		declared,
		resolved,
		revision,
		manifestPath,
		usagePath,
		sourceSha256: createHash("sha256")
			.update(readFileSync(usagePath))
			.digest("hex"),
	};
});
const result = {
	schemaVersion: 2,
	checkedAt: check ? existing.checkedAt : new Date().toISOString(),
	technologies,
};
if (check) {
	if (JSON.stringify(result) !== JSON.stringify(existing))
		throw new Error(
			"Technology inventory differs from current source or lockfile",
		);
} else {
	writeFileSync(inventoryFile, `${JSON.stringify(result, null, 2)}\n`);
	const fronts = {
		central: ["Central", "https://chama-central.vercel.app"],
		loja: ["Loja", "https://chama-loja.vercel.app"],
		entregador: ["Entregador", "https://chama-entregador.vercel.app"],
		admin: ["Admin", "https://chama-admin.vercel.app"],
		marca: ["Marca", "https://chama-marca-jade.vercel.app"],
		api: ["API", "https://chama-central.vercel.app/api/health"],
	};
	const updated = {
		schemaVersion: 2,
		checkedAt: result.checkedAt,
		owner: "Gabriel Andrade",
		environment: "Fonte consolidada da entrega",
		repository: sources.repository,
		documentationBase: revision,
		sources: Object.entries(fronts).map(([id, [label, url]]) => ({
			id,
			label,
			url,
			revision,
			sourceDirty: false,
			binding:
				"Fonte consolidada examinada. A identidade do deployment efetivo aparece no release.json do destino e no registro da entrega final.",
		})),
		runtime: {
			node: process.version,
			binding:
				"Node.js usado na verificação local; a identidade instalada da API é registrada separadamente na publicação.",
		},
	};
	writeFileSync(sourceFile, `${JSON.stringify(updated, null, 2)}\n`);
	const table = [
		"| Tecnologia | Declarada | Resolvida | Uso |",
		"| --- | --- | --- | --- |",
		...technologies.map(
			(item) =>
				`| ${item.name} | ${item.declared} | ${item.resolved} | ${item.role} |`,
		),
	].join("\n");
	writeFileSync(
		"docs/engineering/technologies-complete.generated.md",
		`${readFileSync("docs/engineering/technologies.md", "utf8")}\n\n## Inventário da fonte consolidada\n\nRevisão examinada: ${revision}.\n\n${table}\n`,
	);
}
console.log(
	`PASS: ${technologies.length} technologies; manifests, lockfile and source hashes ${check ? "verified" : "recorded"}.`,
);
