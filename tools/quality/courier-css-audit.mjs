import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import postcss from "postcss";

const revision = "54aaacaa497c3087f77467ef56c461e8e86938e6";
const css = execFileSync(
	"git",
	["show", `${revision}:apps/entregador/src/courier.css`],
	{ encoding: "utf8" },
);
const files = execFileSync(
	"rg",
	["--files", "apps/entregador/src", "packages/ui/src", "packages/demo/src"],
	{ encoding: "utf8" },
)
	.trim()
	.split("\n")
	.filter((p) => /\.(tsx?|jsx?)$/.test(p));
const sources = (await Promise.all(files.map((f) => readFile(f, "utf8")))).join(
	"\n",
);
const dynamic = new Set(["history-section", "pending-section"]);
const ast = postcss.parse(css);
const removed = [];
ast.walkRules((rule) => {
	const classes = Array.from(
		rule.selector.matchAll(/\.([a-zA-Z_][\w-]*)/g),
		(m) => m[1],
	);
	if (
		classes.length &&
		classes.every((name) => !dynamic.has(name) && !sources.includes(name))
	) {
		removed.push(rule.selector);
		rule.remove();
	}
});
ast.walkAtRules((rule) => {
	if (rule.nodes?.length === 0) rule.remove();
});
const seen = new Set();
for (const rule of [...ast.nodes].reverse())
	if (rule.type === "rule") {
		const identity = rule.toString();
		if (seen.has(identity)) {
			removed.push(`duplicate: ${rule.selector}`);
			rule.remove();
		} else seen.add(identity);
	}
await mkdir("docs/evidence/courier-finalization/css", { recursive: true });
await writeFile(
	"docs/evidence/courier-finalization/css/audit.json",
	`${JSON.stringify(
		{
			revision,
			sourceFiles: files.length,
			method:
				"Remove rules only when every class token is absent from current app/shared TS sources; preserve known dynamic section names, global rules, media order and keyframes. Runtime regression is also required.",
			beforeLines: css.split("\n").length,
			afterLines: ast.toString().split("\n").length,
			removed,
		},
		null,
		2,
	)}\n`,
);
if (process.argv.includes("--apply")) {
	const current = await readFile("apps/entregador/src/courier.css", "utf8");
	if (current !== css)
		throw new Error(
			"Migration only applies to the recorded baseline; do not overwrite later refactors.",
		);
	await writeFile("apps/entregador/src/courier.css", ast.toString());
}
console.log(
	JSON.stringify({
		removedRules: removed.length,
		beforeLines: css.split("\n").length,
		afterLines: ast.toString().split("\n").length,
	}),
);
