import assert from "node:assert/strict";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const cdp = process.env.CHAMA_QA_CDP;
if (!cdp)
	throw new Error("Set CHAMA_QA_CDP for the isolated sandboxed Chrome.");
const origin = process.env.CHAMA_QA_CENTRAL_ORIGIN ?? "http://127.0.0.1:49523";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/final-review/central";
const assetRoot = process.env.CHAMA_QA_ASSETS ?? "apps/docs/dist/assets";
const file = (await readdir(assetRoot)).find((name) =>
	/^central-search-index-.*\.json$/.test(name),
);
if (!file) throw new Error("Build the Central before reviewing its routes.");
const documents = JSON.parse(await readFile(`${assetRoot}/${file}`, "utf8"));
const routes = [...new Set(documents.map((entry) => entry.path))].sort();
await mkdir(output, { recursive: true });
const browser = await chromium.connectOverCDP(cdp, { noDefaults: true });
const results = [],
	errors = [],
	resources = new Set(),
	interactions = [];
const selected = new Set([
	"/",
	"/design/creative-process",
	"/components/input",
	"/brand",
	"/product/delivery",
]);
try {
	for (const width of [390, 1440])
		for (const theme of ["light", "dark"]) {
			const context = await browser.newContext({
				viewport: { width, height: 1000 },
				reducedMotion: "reduce",
				locale: "pt-BR",
			});
			await context.addInitScript(
				(value) => localStorage.setItem("chama-docs-theme", value),
				theme,
			);
			const page = await context.newPage();
			page.setDefaultTimeout(10000);
			page.on("pageerror", (error) =>
				errors.push({ url: page.url(), width, theme, message: error.message }),
			);
			try {
				for (const route of routes) {
					await page.goto(origin + route);
					await expect(page.locator("main h1").first()).toBeVisible();
					await page.evaluate(() => document.fonts.ready);
					await page.waitForTimeout(120);
					const state = await page.evaluate(() => ({
						title: document.querySelector("main h1")?.textContent.trim(),
						overflow: document.documentElement.scrollWidth > innerWidth,
						theme: document.documentElement.dataset.docsTheme,
						brokenImages: [...document.querySelectorAll("main img")]
							.filter((img) => img.complete && !img.naturalWidth)
							.map((img) => img.src),
						downloads: [...document.querySelectorAll("main a[download]")].map(
							(a) => a.href,
						),
					}));
					state.downloads
						.filter((url) => url.startsWith(origin))
						.forEach((url) => {
							resources.add(url);
						});
					const violations =
						width === 390
							? (
									await new AxeBuilder({ page })
										.include("main")
										.withTags(["wcag2a", "wcag2aa"])
										.analyze()
								).violations
									.filter((v) => ["serious", "critical"].includes(v.impact))
									.map((v) => ({
										id: v.id,
										impact: v.impact,
										nodes: v.nodes.map((n) => n.target),
									}))
							: [];
					results.push({
						route,
						width,
						theme,
						title: state.title,
						overflow: state.overflow,
						brokenImages: state.brokenImages,
						violations,
					});
					assert.notEqual(state.title, "Página não encontrada");
					if (selected.has(route)) {
						await page.evaluate(async () => {
							await Promise.all(
								[...document.querySelectorAll("main img")].map((img) => {
									img.loading = "eager";
									return img.decode().catch(() => {});
								}),
							);
						});
						await page.screenshot({
							path: `${output}/${route.replaceAll("/", "_") || "home"}-${width}-${theme}.png`,
							fullPage: true,
							animations: "disabled",
						});
					}
					console.log(
						JSON.stringify({
							route,
							width,
							theme,
							overflow: state.overflow,
							violations: violations.length,
						}),
					);
				}
				await page.goto(`${origin}/design/creative-process`);
				const details = page.locator("main details").first();
				await details.locator("summary").click();
				await expect(details).toHaveAttribute("open", "");
				if (width === 390) {
					await page
						.getByRole("button", { name: "Versão integrada", exact: true })
						.click();
					await expect(
						page.getByRole("button", { name: "Versão integrada", exact: true }),
					).toHaveAttribute("aria-pressed", "true");
				}
				await page
					.getByRole("button", { name: "Pesquisar na Central", exact: true })
					.click();
				const input = page.getByPlaceholder("Pesquisar um assunto…");
				await input.fill("Nada nasceu pronto");
				await expect(page.getByRole("option").first()).toBeVisible();
				await page.keyboard.press("Enter");
				await expect(page).toHaveURL(/\/design\/creative-process/);
				await expect(page.getByRole("dialog")).toHaveCount(0);
				interactions.push({
					width,
					theme,
					creativeDetails: true,
					comparison: true,
					search: true,
				});
			} finally {
				await context.close();
			}
		}
	const downloads = [];
	for (const url of resources) {
		const response = await fetch(url);
		downloads.push({
			url,
			status: response.status,
			type: response.headers.get("content-type"),
		});
		assert.equal(response.ok, true, url);
	}
	await writeFile(
		`${output}/downloads.json`,
		JSON.stringify(downloads, null, 2),
	);
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify({ origin, routes, results, interactions, errors }, null, 2),
	);
	await browser.close();
}
const failures = results.filter(
	(r) => r.overflow || r.brokenImages.length || r.violations.length,
);
console.log(
	JSON.stringify({
		routes: routes.length,
		checks: results.length,
		failures: failures.length,
		pageErrors: errors.length,
	}),
);
if (failures.length || errors.length) process.exitCode = 1;
