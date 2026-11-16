// Compatibility entry point: the expanded central owns the portal checks.
import { spawnSync } from "node:child_process";
const part = process.env.CHAMA_PORTAL_PART ?? "all";
const layouts = [0, 5, 10, 15].map((offset) => ({ part: "layout", offset }));
const diagrams = [
	"journey",
	"return",
	"support",
	"admin",
	"availability",
	"architecture",
	"states",
].map((collection) => ({ part: "diagrams", collection }));
const aliases = {
	all: [
		...layouts,
		...diagrams,
		{ part: "f01" },
		{ part: "input" },
		{ part: "feedback-status" },
		{ part: "navigation" },
		{ part: "downloads" },
	],
	"layout-desktop": layouts.map((job) => ({ ...job, width: 1440 })),
	"layout-mobile": layouts.map((job) => ({ ...job, width: 390 })),
	flows: diagrams,
};
for (const job of aliases[part] ?? [{ part }]) {
	const result = spawnSync(
		process.execPath,
		["tools/quality/docs-central.mjs"],
		{
			stdio: "inherit",
			env: {
				...process.env,
				CHAMA_PORTAL_PART: job.part,
				...(job.offset !== undefined
					? { CHAMA_PORTAL_FROM: String(job.offset) }
					: {}),
				...(job.collection ? { CHAMA_PORTAL_COLLECTION: job.collection } : {}),
				...(job.width ? { CHAMA_PORTAL_WIDTH: String(job.width) } : {}),
			},
		},
	);
	if (result.error) throw result.error;
	if (result.status !== 0) process.exit(result.status ?? 1);
}
