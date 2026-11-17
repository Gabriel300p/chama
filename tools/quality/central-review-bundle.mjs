import { mkdir, writeFile } from "node:fs/promises";
import { build } from "vite";

const output =
	process.env.CHAMA_REVIEW_OUTPUT ?? "output/central-review/bundle";
await mkdir(output, { recursive: true });
await build({
	configFile: "apps/docs/vite.config.ts",
	logLevel: "silent",
	build: { write: false, reportCompressedSize: false },
	plugins: [
		{
			name: "central-bundle-evidence",
			async generateBundle(_options, bundle) {
				for (const chunk of Object.values(bundle))
					if (chunk.type === "chunk" && chunk.isEntry) {
						const modules = Object.entries(chunk.modules)
							.map(([name, m]) => ({
								name: name.replace(process.cwd() + "/", ""),
								renderedLength: m.renderedLength ?? 0,
							}))
							.sort((a, b) => b.renderedLength - a.renderedLength);
						const report = {
							entry: chunk.fileName,
							bytes: Buffer.byteLength(chunk.code),
							moduleCount: modules.length,
							notes:
								"renderedLength is before final minification; do not add it as a share of the minified entry",
							unneededInitial: modules.filter((m) =>
								/table-core|react-select\/|cmdk\//.test(m.name),
							),
							modules,
						};
						await writeFile(
							`${output}/report.json`,
							JSON.stringify(report, null, 2),
						);
						console.log(
							JSON.stringify({ ...report, modules: modules.slice(0, 10) }),
						);
					}
			},
		},
	],
});
