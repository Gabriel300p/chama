import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import {
	importViolations,
	sourceViolations,
	styleViolations,
} from "./architecture-policy.mjs";

const Roots = [
	"apps/api",
	"apps/loja",
	"apps/entregador",
	"apps/admin",
	"apps/docs",
	"apps/marca",
	"packages/ui",
	"packages/domain",
	"packages/demo",
	"packages/data",
	"packages/mock",
	"packages/transport",
	"packages/assets",
	"packages/config",
];
const Owners = new Map(
	Roots.map((root) => [
		JSON.parse(fs.readFileSync(`${root}/package.json`, "utf8")).name,
		root,
	]),
);
const violations = [];
let checked = 0;

function walk(directory) {
	return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		if (entry.name === "dist" || entry.name === "node_modules") return [];
		const file = path.join(directory, entry.name);
		return entry.isDirectory() ? walk(file) : [file];
	});
}
function owner(file) {
	return Roots.find((root) => file === root || file.startsWith(`${root}/`));
}
function packageName(specifier) {
	return specifier.startsWith("@")
		? specifier.split("/").slice(0, 2).join("/")
		: specifier.split("/")[0];
}
function inspect(file, root, specifier) {
	const target = specifier.startsWith(".")
		? owner(path.normalize(path.join(path.dirname(file), specifier)))
		: Owners.get(packageName(specifier));
	const absolute = specifier.startsWith(".")
		? path.normalize(path.join(path.dirname(file), specifier))
		: undefined;
	const resolved = absolute
		? [
				absolute,
				`${absolute}.ts`,
				`${absolute}.tsx`,
				`${absolute}/index.ts`,
				`${absolute}/index.tsx`,
			].find((p) => fs.existsSync(p) && fs.statSync(p).isFile())
		: undefined;
	for (const problem of importViolations({
		file,
		root,
		target,
		resolved,
		specifier,
	}))
		violations.push(`${file}: ${problem}: ${specifier}`);
}
for (const root of Roots) {
	for (const file of walk(`${root}/src`).filter((file) =>
		/\.(tsx?|mjs)$/.test(file),
	)) {
		checked += 1;
		const source = ts.createSourceFile(
			file,
			fs.readFileSync(file, "utf8"),
			ts.ScriptTarget.Latest,
			true,
		);
		for (const problem of sourceViolations(file, source, ts))
			violations.push(`${file}: ${problem}`);
		function visit(node) {
			if (
				(ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
				node.moduleSpecifier &&
				ts.isStringLiteral(node.moduleSpecifier)
			) {
				inspect(file, root, node.moduleSpecifier.text);
			}
			if (
				ts.isCallExpression(node) &&
				node.expression.kind === ts.SyntaxKind.ImportKeyword &&
				ts.isStringLiteral(node.arguments[0])
			) {
				inspect(file, root, node.arguments[0].text);
			}
			ts.forEachChild(node, visit);
		}
		visit(source);
	}
}
for (const root of Roots) {
	for (const file of walk(`${root}/src`).filter((file) =>
		file.endsWith(".css"),
	)) {
		for (const problem of styleViolations(file, fs.readFileSync(file, "utf8")))
			violations.push(`${file}: ${problem}`);
	}
}
if (violations.length) {
	console.error(violations.join("\n"));
	process.exitCode = 1;
} else {
	console.log(
		`PASS: ${checked} source files; package ownership, feature APIs, named components and public-entry checks passed.`,
	);
}
