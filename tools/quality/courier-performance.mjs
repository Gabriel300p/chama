import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { performance } from "node:perf_hooks";
import { setTimeout as delay } from "node:timers/promises";
import { chromium, expect } from "playwright/test";
import { createContactServer } from "../../apps/api/src/server.ts";
import { ContactStore } from "../../packages/mock/src/store.ts";

const phase = process.env.CHAMA_PERF_PHASE ?? "baseline";
const root = resolve(
	process.env.CHAMA_PERF_ROOT ?? "output/finalization-baseline/entregador",
);
const output = `docs/evidence/courier-finalization/performance/${phase}`;
await mkdir(output, { recursive: true });
const origin = "http://127.0.0.1:51945";
const store = new ContactStore([]);
const app = createContactServer({
	store,
	publicMode: true,
	allowedOrigins: [origin],
});
await new Promise((r) => app.server.listen(0, "127.0.0.1", r));
const preview = spawn(process.execPath, ["tools/portfolio/preview.mjs"], {
	env: {
		...process.env,
		CHAMA_PORTFOLIO_ROOT: root,
		CHAMA_PORTFOLIO_API_PORT: String(app.server.address().port),
		CHAMA_PORTFOLIO_PREVIEW_PORT: "51945",
	},
	stdio: ["ignore", "pipe", "inherit"],
});
const report = {
	phase,
	release: JSON.parse(await readFile(resolve(root, "release.json"), "utf8")),
	method:
		"3 fresh contexts per volume, sandboxed Chrome, viewport 390x844, CPU throttle 4x, local fixture; wall time includes automation. Heap after forced GC. Not physical-device or user-research evidence.",
	samples: [],
	errors: [],
};
function contacts(n) {
	return Array.from({ length: n }, (_, i) => ({
		id: `P${i}`,
		reference: `${1000 + i}`,
		storeId: "esquina",
		courierId: "rafael",
		store: "Z Deli",
		courier: "Gabriel",
		phone: "11900000001",
		contactName: "Marina",
		message: "Combinar a entrada lateral.",
		status: i < 3 ? "pending" : "attended",
		createdAt: new Date(Date.now() - (i + 10) * 60000).toISOString(),
		attendedAt:
			i < 3 ? null : new Date(Date.now() - (i + 5) * 60000).toISOString(),
		events: [],
	}));
}
let browser;
try {
	for (let i = 0; i < 50; i++) {
		if (
			await fetch(`${origin}/api/health`)
				.then((r) => r.ok)
				.catch(() => false)
		)
			break;
		await delay(100);
	}
	browser = await chromium.launch({
		executablePath: "/tmp/chama-architecture-browser/chrome",
		chromiumSandbox: true,
	});
	const anchor = await browser.newContext();
	await anchor.newPage();
	for (const count of process.env.CHAMA_PERF_GESTURE ? [2000] : [20, 200, 2000])
		for (let attempt = 1; attempt <= 3; attempt++) {
			const c = await browser.newContext({
				viewport: { width: 390, height: 844 },
				reducedMotion: process.env.CHAMA_PERF_GESTURE
					? "no-preference"
					: "reduce",
			});
			await c.addInitScript(() =>
				Object.defineProperty(Notification, "permission", {
					get: () => "denied",
				}),
			);
			const p = await c.newPage();
			p.on("pageerror", (e) => report.errors.push(e.message));
			const rows = contacts(count);
			let reads = 0;
			await p.route("**/api/contacts", (r) => {
				reads++;
				return r.fulfill({ json: { ...store.info(), contacts: rows } });
			});
			const cdp = await c.newCDPSession(p);
			await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
			await cdp.send("Performance.enable");
			const started = performance.now();
			await p.goto(origin, { waitUntil: "domcontentloaded" });
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await p.evaluate(() => document.fonts.ready);
			const readyMs = performance.now() - started;
			await p.locator(".history-section .conversation-item").first().click();
			await expect(
				p.locator(".history-section .conversation-item[aria-current=true]"),
			).toHaveCount(1);
			await expect(p.locator(".cd-card")).toHaveCount(4);
			let gesture;
			if (process.env.CHAMA_PERF_GESTURE) {
				await expect(p.locator(".cd-card[data-top='1']")).toHaveCSS(
					"transform",
					"matrix(1, 0, 0, 1, 0, 0)",
				);
				const box = await p.locator(".cd-card[data-top='1']").boundingBox();
				const before = await cdp.send("Performance.getMetrics");
				await p.evaluate(() => {
					window.__frameGaps = [];
					window.__recordFrames = true;
					let last = performance.now();
					const frame = (now) => {
						if (!window.__recordFrames) return;
						window.__frameGaps.push(now - last);
						last = now;
						requestAnimationFrame(frame);
					};
					requestAnimationFrame(frame);
				});
				await p.mouse.move(box.x + 40, box.y + 120);
				await p.mouse.down();
				for (let step = 1; step <= 30; step++)
					await p.mouse.move(box.x + 40 + step * 3, box.y + 120);
				await p.mouse.up();
				await delay(400);
				const gaps = await p.evaluate(() => {
					window.__recordFrames = false;
					return window.__frameGaps;
				});
				const after = await cdp.send("Performance.getMetrics");
				const task = (m) =>
					m.metrics.find((x) => x.name === "TaskDuration").value;
				gesture = {
					samples: gaps.length,
					medianFrameGapMs: gaps.toSorted((a, b) => a - b)[
						Math.floor(gaps.length / 2)
					],
					longFramesOver50ms: gaps.filter((x) => x > 50).length,
					taskMs: Math.round((task(after) - task(before)) * 1000),
				};
			}
			await cdp.send("HeapProfiler.collectGarbage");
			const { metrics } = await cdp.send("Performance.getMetrics");
			const m = Object.fromEntries(metrics.map((x) => [x.name, x.value]));
			report.samples.push({
				gesture,
				count,
				attempt,
				readyMs: Math.round(readyMs),
				heapBytes: m.JSHeapUsedSize,
				nodes: m.Nodes,
				taskSeconds: m.TaskDuration,
				reads,
				cards: await p.locator(".cd-card").count(),
				historyRows: await p
					.locator(".history-section .conversation-item")
					.count(),
			});
			console.log(JSON.stringify(report.samples.at(-1)));
			await c.close();
		}
	assert.deepEqual(report.errors, []);
} finally {
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	await browser?.close();
	preview.kill("SIGTERM");
	await app.close();
}
