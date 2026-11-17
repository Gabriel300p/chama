import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const endpoint = process.env.CHAMA_QA_CDP;
if (!endpoint) throw new Error("Set CHAMA_QA_CDP");
const origin = process.env.CHAMA_QA_CENTRAL_ORIGIN ?? "http://127.0.0.1:49523";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/final-review/components";
await mkdir(output, { recursive: true });
const browser = await chromium.connectOverCDP(endpoint, { noDefaults: true });
const checks = [];
try {
	for (const theme of ["light", "dark"]) {
		const context = await browser.newContext({
			viewport: { width: 390, height: 1000 },
			reducedMotion: "reduce",
		});
		await context.addInitScript(
			(t) => localStorage.setItem("chama-docs-theme", t),
			theme,
		);
		const page = await context.newPage();
		await page.goto(`${origin}/components/metric-card`);
		await page.getByLabel("Tom do indicador").waitFor();
		for (const tone of [
			"neutral",
			"accent",
			"success",
			"positive",
			"danger",
			"negative",
			"info",
			"warning",
		]) {
			await page.getByLabel("Tom do indicador").selectOption(tone);
			const violations = (
				await new AxeBuilder({ page })
					.include("main")
					.withTags(["wcag2a", "wcag2aa"])
					.analyze()
			).violations
				.filter((v) => ["critical", "serious"].includes(v.impact))
				.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
			checks.push({ theme, tone, violations });
			assert.deepEqual(violations, []);
		}
		await page.goto(`${origin}/patterns/operational-support`);
		await page.locator('main a[href*="#diagram-F02.2"]').first().waitFor();
		const links = await page
			.locator('main a[href*="#diagram-F02"]')
			.evaluateAll((nodes) =>
				nodes.map((n) => ({
					text: n.textContent,
					href: n.getAttribute("href"),
				})),
			);
		assert.ok(
			links.some((link) => link.href.includes("diagram-F02.2")),
			"Subflow F02.2 must preserve its hash and link to the current route",
		);
		await page.locator('main a[href*="#diagram-F02.2"]').first().click();
		await page.waitForURL(/patterns\/return-and-confirm#diagram-F02\.2$/);
		checks.push({ theme, artifactSubflows: links });
		await context.close();
	}
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(checks, null, 2));
	await browser.close();
}
console.log(
	JSON.stringify({
		metricToneChecks: 16,
		artifactSubflows: true,
		passed: true,
	}),
);
