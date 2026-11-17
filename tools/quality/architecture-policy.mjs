import path from "node:path";

const packageDependencies = {
	ui: ["ui", "assets", "config"],
	data: ["data", "domain"],
	domain: ["domain"],
	transport: ["transport", "domain"],
	mock: ["mock", "domain"],
	demo: ["demo", "domain", "data", "mock"],
	assets: ["assets"],
	config: ["config"],
};
export function featureOwner(file) {
	return file
		.replaceAll("\\", "/")
		.match(/^(apps\/[^/]+\/src\/features\/[^/]+)(?:\/|$)/)?.[1];
}
/** Check resolved source identities, including relative imports; aliases cannot bypass ownership. */
export function importViolations({ file, root, target, resolved, specifier }) {
	const errors = [];
	if (
		specifier.includes("@bboss/") ||
		specifier.startsWith("/home/") ||
		specifier.startsWith("#/")
	)
		errors.push("depends on original workspace");
	if (target?.startsWith("apps/") && target !== root)
		errors.push("cross-app import");
	const name = root?.startsWith("packages/") ? root.split("/")[1] : undefined;
	if (
		name &&
		target &&
		packageDependencies[name] &&
		!packageDependencies[name].includes(target.split("/")[1])
	)
		errors.push(`${name} imports another responsibility`);
	if (
		name === "domain" &&
		["react", "react-dom", "@tanstack/react-query"].some(
			(p) => specifier === p || specifier.startsWith(`${p}/`),
		)
	)
		errors.push("domain imports React runtime");
	if (
		root?.startsWith("apps/") &&
		root !== "apps/api" &&
		target === "packages/mock"
	)
		errors.push("browser app imports mock core");
	const feature = resolved && featureOwner(resolved);
	if (
		feature &&
		feature !== featureOwner(file) &&
		resolved !== `${feature}/index.ts`
	)
		errors.push("feature private import; use its public entry");
	return errors;
}
export function sourceViolations(file, source, ts) {
	const errors = [];
	if (path.basename(file) === "index.tsx")
		errors.push("component implementation must have a named file");
	if (path.basename(file) === "styles.ts")
		errors.push(
			"class aliases must live on their JSX element; real variants use variants.ts",
		);
	if (
		path.basename(file) === "index.ts" &&
		source.statements.some(
			(n) =>
				!ts.isImportDeclaration(n) &&
				!ts.isExportDeclaration(n) &&
				!ts.isEmptyStatement(n),
		)
	)
		errors.push("public entry contains implementation");
	return errors;
}

export function styleViolations(file, text) {
	const errors = [];
	if (file.endsWith(".module.css"))
		errors.push(
			"component styles use Tailwind; CSS exceptions must be explicit",
		);
	if (/@apply\b/.test(text))
		errors.push("layout utilities belong on JSX, not CSS @apply aliases");
	if (file.startsWith("packages/") && /@source\s+["'][^"']*apps\//.test(text))
		errors.push("a shared package must not scan its app consumers");
	return errors;
}
