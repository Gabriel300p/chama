import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";

const origins = (
	process.env.CHAMA_REVIEW_ORIGINS ??
	"https://chama-portfolio.vercel.app,http://127.0.0.1:4682"
).split(",");
const output =
	process.env.CHAMA_REVIEW_OUTPUT ?? "output/central-review/benchmark";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const report = {
	at: new Date().toISOString(),
	localSource: {
		revision: execFileSync("git", ["rev-parse", "HEAD"], {
			encoding: "utf8",
		}).trim(),
		dirty: !!execFileSync("git", ["status", "--porcelain"], {
			encoding: "utf8",
		}).trim(),
	},
	viewport: { width: 1440, height: 1100 },
	notes: [
		"Fresh browser contexts; no network or CPU throttling",
		"gzip bytes recomputed at the same compression level; server transfer sizes are not comparable with a local preview",
		"CDP heap excludes decoded bitmaps/GPU; warm modules and browser history can retain memory",
	],
	samples: [],
	passed: false,
};
try {
	for (const origin of origins)
		for (const reducedMotion of ["reduce", "no-preference"]) {
			const context = await browser.newContext({
				viewport: report.viewport,
				reducedMotion,
			});
			await context.addInitScript(() => {
				window.__centralMeasure = {
					marker: crypto.randomUUID(),
					queries: 0,
					added: 0,
					removed: 0,
				};
				const native = window.matchMedia.bind(window);
				window.matchMedia = (query) => {
					if (query === "(prefers-reduced-motion: reduce)")
						window.__centralMeasure.queries++;
					return native(query);
				};
				for (const method of ["addEventListener", "removeEventListener"]) {
					const original = MediaQueryList.prototype[method];
					MediaQueryList.prototype[method] = function (...args) {
						if (
							args[0] === "change" &&
							this.media === "(prefers-reduced-motion: reduce)"
						)
							window.__centralMeasure[
								method.startsWith("add") ? "added" : "removed"
							]++;
						return original.apply(this, args);
					};
				}
			});
			const page = await context.newPage();
			const session = await context.newCDPSession(page);
			await session.send("Performance.enable");
			await page.goto(origin, { waitUntil: "networkidle" });
			await page.evaluate(() => document.fonts.ready);
			const marker = await page.evaluate(() => window.__centralMeasure.marker);
			const resources = await page.evaluate(() =>
				performance
					.getEntriesByType("resource")
					.filter((r) => /\.(js|webp|png)$/.test(new URL(r.name).pathname))
					.map((r) => ({ url: r.name, bytes: r.decodedBodySize })),
			);
			const scripts = resources.filter((r) => r.url.endsWith(".js"));
			let gzipBytes = 0;
			for (const script of scripts) {
				const r = await context.request.get(script.url);
				assert.equal(r.status(), 200);
				gzipBytes += gzipSync(await r.body()).length;
			}
			async function memory(name) {
				await session.send("HeapProfiler.collectGarbage");
				const metrics = Object.fromEntries(
					(await session.send("Performance.getMetrics")).metrics.map((m) => [
						m.name,
						m.value,
					]),
				);
				const state = await page.evaluate(() => window.__centralMeasure);
				return {
					name,
					heapBytes: metrics.JSHeapUsedSize,
					DOMNodes: metrics.Nodes,
					activeReducedListeners: state.added - state.removed,
					mediaQueries: state.queries,
				};
			}
			const initial = await memory("cold-home"),
				cycles = [];
			if (reducedMotion === "reduce")
				for (let i = 0; i < 4; i++) {
					for (const path of [
						"/patterns/contact-request",
						"/product/backlog",
						"/engineering/technologies",
						"/components/data-table",
						"/",
					]) {
						await page
							.locator(`#docs-navigation a[href="${path}"]`)
							.evaluate((a) => a.click());
						await page.waitForURL(new URL(path, origin).href);
						await page.waitForLoadState("networkidle");
						assert.equal(
							await page.evaluate(() => window.__centralMeasure.marker),
							marker,
							"SPA document preserved",
						);
					}
					cycles.push(await memory(`cycle-${i + 1}`));
				}
			const images = resources.filter((r) => /\.(webp|png)$/.test(r.url));
			const release = origin.startsWith("https://")
				? await fetch(origin + "/release.json", { cache: "no-store" }).then(
						(r) => r.json(),
					)
				: undefined;
			const sample = {
				release,
				origin,
				reducedMotion,
				javascriptBytes: scripts.reduce((n, s) => n + s.bytes, 0),
				standardGzipBytes: gzipBytes,
				javascriptFiles: scripts.map((s) => ({
					path: new URL(s.url).pathname,
					bytes: s.bytes,
				})),
				imageBytes: images.reduce((n, s) => n + s.bytes, 0),
				images: images.map((s) => ({
					path: new URL(s.url).pathname,
					bytes: s.bytes,
				})),
				initial,
				cycles,
			};
			report.samples.push(sample);
			await context.close();
		}
	report.passed = true;
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
	await browser.close();
}
console.log(
	JSON.stringify(
		report.samples.map(
			({
				origin,
				reducedMotion,
				javascriptBytes,
				standardGzipBytes,
				imageBytes,
				initial,
				cycles,
			}) => ({
				origin,
				reducedMotion,
				javascriptBytes,
				standardGzipBytes,
				imageBytes,
				initial,
				cycles,
			}),
		),
	),
);
