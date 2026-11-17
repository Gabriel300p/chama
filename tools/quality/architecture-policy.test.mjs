import assert from "node:assert/strict";
import { test } from "node:test";
import ts from "typescript";
import {
	importViolations,
	sourceViolations,
	styleViolations,
} from "./architecture-policy.mjs";

const inspect = (patch) =>
	importViolations({
		file: "apps/loja/src/app/router.tsx",
		root: "apps/loja",
		...patch,
	});
test("relative paths cannot cross apps or bypass UI ownership", () => {
	assert.ok(
		inspect({
			target: "apps/admin",
			resolved: "apps/admin/src/app/router.tsx",
			specifier: "../../../admin/src/app/router",
		}).includes("cross-app import"),
	);
	assert.ok(
		importViolations({
			file: "packages/ui/src/Card.tsx",
			root: "packages/ui",
			target: "packages/data",
			resolved: "packages/data/src/index.ts",
			specifier: "../../../data/src",
		}).length,
	);
});
test("feature composition uses public entries, while internals can use each other", () => {
	const target = "apps/loja/src/features/requests/pages/RequesterPage.tsx";
	assert.ok(
		inspect({
			target: "apps/loja",
			resolved: target,
			specifier: "../features/requests/pages/RequesterPage",
		}).length,
	);
	assert.deepEqual(
		inspect({
			target: "apps/loja",
			resolved: "apps/loja/src/features/requests/index.ts",
			specifier: "../features/requests",
		}),
		[],
	);
	assert.deepEqual(
		importViolations({
			file: "apps/loja/src/features/requests/hooks/useHistory.ts",
			root: "apps/loja",
			target: "apps/loja",
			resolved: target,
			specifier: "../pages/RequesterPage",
		}),
		[],
	);
});
test("domain stays independent of React and browser apps stay independent of mock", () => {
	assert.ok(
		importViolations({
			file: "packages/domain/src/contracts.ts",
			root: "packages/domain",
			specifier: "react/jsx-runtime",
		}).length,
	);
	assert.ok(
		inspect({
			target: "packages/mock",
			resolved: "packages/mock/src/index.ts",
			specifier: "@chama/mock",
		}).length,
	);
	assert.deepEqual(
		inspect({
			target: "packages/domain",
			resolved: "packages/domain/src/index.ts",
			specifier: "@chama/domain",
		}),
		[],
	);
});
test("component filenames and public entries cannot hide implementation", () => {
	const parse = (text) =>
		ts.createSourceFile("file.ts", text, ts.ScriptTarget.Latest, true);
	assert.ok(
		sourceViolations(
			"apps/docs/src/Card/index.tsx",
			parse("export function Card() {}"),
			ts,
		).length,
	);
	assert.ok(
		sourceViolations(
			"packages/domain/src/index.ts",
			parse("export const participants = [];"),
			ts,
		).length,
	);
	assert.ok(
		sourceViolations(
			"apps/loja/src/styles.ts",
			parse('export const card="p-6";'),
			ts,
		).length,
	);
	assert.ok(
		sourceViolations(
			"packages/domain/src/index.ts",
			parse("export default createService();"),
			ts,
		).length,
	);
	assert.deepEqual(
		sourceViolations(
			"packages/domain/src/index.ts",
			parse('export type { Contact } from "./contracts";'),
			ts,
		),
		[],
	);
});

test("styles cannot hide utility aliases or make packages scan consumers", () => {
	assert.ok(
		styleViolations("apps/docs/src/Card.module.css", ".card {}").length,
	);
	assert.ok(
		styleViolations("apps/loja/src/app/styles.css", ".card { @apply p-6; }")
			.length,
	);
	assert.ok(
		styleViolations("packages/ui/src/styles.css", '@source "../../../apps/";')
			.length,
	);
	assert.deepEqual(
		styleViolations("apps/loja/src/app/styles.css", '@source "../";'),
		[],
	);
	assert.deepEqual(
		styleViolations(
			"packages/assets/src/fonts.css",
			"@font-face { font-family: Chama; }",
		),
		[],
	);
});
