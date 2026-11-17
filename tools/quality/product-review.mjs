import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const endpoint = process.env.CHAMA_QA_CDP;
if (!endpoint) throw new Error("Set CHAMA_QA_CDP");
const firstPort = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49520);
const output = process.env.CHAMA_QA_OUTPUT ?? "output/final-review/products";
await mkdir(output, { recursive: true });
const browser = await chromium.connectOverCDP(endpoint, { noDefaults: true });
const results = [],
	errors = [];
const apps = [
	{ name: "loja", offset: 0, routes: ["/", "/historico"] },
	{ name: "entregador", offset: 1, routes: ["/"] },
	{
		name: "admin",
		offset: 2,
		routes: ["/", "/contatos", "/lojas", "/entregadores", "/configuracoes"],
	},
];
try {
	for (const width of [390, 1440])
		for (const app of apps) {
			const context = await browser.newContext({
				viewport: { width, height: 1000 },
				reducedMotion: "reduce",
				locale: "pt-BR",
			});
			const page = await context.newPage();
			page.on("pageerror", (error) =>
				errors.push({ app: app.name, width, message: error.message }),
			);
			try {
				const paths = [
					...app.routes,
					...["normal", "empty", "loading", "error", "incoming", "long"].map(
						(s) => `/?scenario=${s}`,
					),
				];
				for (const route of paths) {
					await page.goto(`http://127.0.0.1:${firstPort + app.offset}${route}`);
					await page.evaluate(() => document.fonts.ready);
					await page.waitForTimeout(1000);
					const state = await page.evaluate(() => ({
						overflow: document.documentElement.scrollWidth > innerWidth,
						rendered: Boolean(document.querySelector("#root")?.children.length),
						brokenImages: [...document.querySelectorAll("img")]
							.filter((img) => img.complete && !img.naturalWidth)
							.map((img) => img.src),
					}));
					const violations =
						width === 390 && route === "/"
							? (
									await new AxeBuilder({ page })
										.withTags(["wcag2a", "wcag2aa"])
										.analyze()
								).violations
									.filter((v) => ["critical", "serious"].includes(v.impact))
									.map((v) => ({
										id: v.id,
										nodes: v.nodes.map((n) => n.target),
									}))
							: [];
					results.push({ app: app.name, width, route, ...state, violations });
					assert.ok(state.rendered);
					if (
						width === 390 &&
						(route === "/" || route.includes("long") || route.includes("error"))
					)
						await page.screenshot({
							path: `${output}/${app.name}-${route.replaceAll(/[/?=]/g, "_")}-${width}.png`,
							fullPage: true,
							animations: "disabled",
						});
					console.log(
						JSON.stringify({
							app: app.name,
							width,
							route,
							overflow: state.overflow,
							violations: violations.length,
						}),
					);
				}
			} finally {
				await context.close();
			}
		}
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify({ results, errors }, null, 2),
	);
	await browser.close();
}
const failures = results.filter(
	(r) => r.overflow || r.brokenImages.length || r.violations.length,
);
console.log(
	JSON.stringify({
		checks: results.length,
		failures: failures.length,
		pageErrors: errors.length,
	}),
);
if (failures.length || errors.length) process.exitCode = 1;
