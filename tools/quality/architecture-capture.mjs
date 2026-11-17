import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const endpoint = process.env.CHAMA_QA_CDP;
if (!endpoint)
	throw new Error("Set CHAMA_QA_CDP to the isolated Chrome endpoint.");
const firstPort = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49420);
const output = process.env.CHAMA_QA_OUTPUT ?? "output/architecture/final";
const browser = await chromium.connectOverCDP(endpoint, { noDefaults: true });
const routes = [
	["loja", 0, "/"],
	["entregador", 1, "/"],
	["admin", 2, "/"],
	["docs", 3, "/"],
	["marca", 4, "/"],
	["input", 3, "/components/input"],
	["button", 3, "/components/button"],
	["history", 0, "/historico"],
	["contacts", 2, "/contatos"],
	["settings", 2, "/configuracoes"],
];
const report = [];
await mkdir(output, { recursive: true });
try {
	for (const [name, offset, path] of routes) {
		for (const width of [390, 768, 1440]) {
			const context = await browser.newContext({
				viewport: { width, height: 1000 },
				reducedMotion: "reduce",
			});
			try {
				const page = await context.newPage();
				const errors = [];
				page.on("pageerror", (error) => errors.push(error.message));
				await page.clock.setFixedTime(new Date("2026-11-17T13:39:00Z"));
				await page.goto(`http://127.0.0.1:${firstPort + offset}${path}`);
				await page.evaluate(() => document.fonts.ready);
				// Allow route motion and the virtual list's measurements to settle.
				await page.waitForTimeout(1800);
				await page.screenshot({
					path: `${output}/${name}-${width}.png`,
					fullPage: true,
					animations: "disabled",
				});
				if (name === "entregador")
					await page.screenshot({
						path: `${output}/${name}-${width}-viewport.png`,
						animations: "disabled",
					});
				const elements = await page.evaluate(() =>
					[...document.querySelectorAll("body *")]
						.filter(
							(e) =>
								e instanceof HTMLElement &&
								!["SCRIPT", "STYLE"].includes(e.tagName),
						)
						.map((e) => {
							const style = getComputedStyle(e),
								rect = e.getBoundingClientRect();
							return {
								tag: e.tagName,
								classes: e.className,
								text: e.textContent?.trim().slice(0, 35),
								box: [rect.x, rect.y, rect.width, rect.height],
								css: Object.fromEntries(
									[
										"display",
										"position",
										"color",
										"backgroundColor",
										"fontFamily",
										"fontWeight",
										"fontSize",
										"lineHeight",
										"padding",
										"margin",
										"border",
										"borderRadius",
										"gap",
										"gridTemplateColumns",
										"opacity",
									].map((key) => [key, style[key]]),
								),
							};
						}),
				);
				await writeFile(
					`${output}/${name}-${width}.json`,
					JSON.stringify(elements),
				);
				report.push({
					name,
					width,
					url: page.url(),
					errors,
					overflow: await page.evaluate(
						() => document.documentElement.scrollWidth > innerWidth,
					),
				});
			} finally {
				await context.close();
			}
		}
	}
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
	await browser.close();
}
const failures = report.filter((r) => r.errors.length || r.overflow);
console.log(JSON.stringify({ captures: report.length, failures }));
if (failures.length) process.exitCode = 1;
