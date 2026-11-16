import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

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
	if (
		specifier.includes("@bboss/") ||
		specifier.startsWith("/home/") ||
		specifier.startsWith("#/")
	) {
		violations.push(`${file}: dependency on original workspace: ${specifier}`);
	}
	if (target?.startsWith("apps/") && target !== root) {
		violations.push(`${file}: cross-app import ${specifier}`);
	}
	if (
		root === "packages/ui" &&
		target &&
		!["packages/ui", "packages/config", "packages/assets"].includes(target)
	) {
		violations.push(`${file}: UI depends on business/data ${specifier}`);
	}
	if (
		root === "packages/data" &&
		target &&
		!["packages/data", "packages/domain"].includes(target)
	) {
		violations.push(`${file}: data depends on implementation/UI: ${specifier}`);
	}
	if (
		root === "packages/transport" &&
		target &&
		!["packages/transport", "packages/domain"].includes(target)
	)
		violations.push(
			`${file}: transport depends on implementation/UI: ${specifier}`,
		);
	if (
		root === "packages/mock" &&
		target &&
		!["packages/mock", "packages/domain"].includes(target)
	)
		violations.push(`${file}: mock depends on runtime/UI: ${specifier}`);
	if (
		root?.startsWith("apps/") &&
		root !== "apps/api" &&
		target === "packages/mock"
	)
		violations.push(`${file}: app imports server mock: ${specifier}`);
	if (root === "packages/assets" && target && target !== root) {
		violations.push(`${file}: assets depend on runtime: ${specifier}`);
	}
	const importsRuntime = [
		"react",
		"react-dom",
		"@tanstack/react-query",
	].includes(packageName(specifier));
	if (
		root === "packages/domain" &&
		((target && target !== root) || importsRuntime)
	) {
		violations.push(`${file}: domain depends on runtime ${specifier}`);
	}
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
if (violations.length) {
	console.error(violations.join("\n"));
	process.exitCode = 1;
} else {
	console.log(
		`PASS: ${checked} source files; no cross-app, source-checkout, UI/data or domain/runtime imports.`,
	);
}
