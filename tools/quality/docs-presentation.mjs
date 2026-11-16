import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = process.env.CHAMA_DOCS_ORIGIN ?? "http://127.0.0.1:4423";
const output =
	process.env.CHAMA_PRESENTATION_OUTPUT ??
	"output/playwright/chama-central-wefit";
const part = process.env.CHAMA_PRESENTATION_PART ?? "all";
assert.ok(["all", "layout", "interaction"].includes(part));
const steps = [
	"problema",
	"decisoes",
	"solucao",
	"marca",
	"construcao",
	"evidencias",
];
const report = {
	origin,
	part,
	observedAt: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	passed: false,
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(origin).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
const context = await browser.newContext({
	reducedMotion: "reduce",
	locale: "pt-BR",
	viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("console", (message) => {
	if (message.type() === "error") report.errors.push(message.text());
});
page.on("response", (response) => {
	if (response.status() >= 400)
		report.errors.push(`${response.status()} ${response.url()}`);
});
async function visit(path) {
	await page.goto(origin + path);
	await expect(page.locator("h1")).toHaveCount(1);
	await page.evaluate(async () => {
		await document.fonts.ready;
		for (const img of document.images) img.loading = "eager";
		await Promise.all([...document.images].map((img) => img.decode()));
	});
}
async function audit(name) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	const violations = result.violations.map((item) => ({
		id: item.id,
		nodes: item.nodes.map((node) => ({
			target: node.target,
			summary: node.failureSummary,
		})),
	}));
	report.audits.push({ name, violations });
	assert.deepEqual(violations, [], name);
}
try {
	if (part !== "interaction") {
		for (const theme of ["light", "dark"]) {
			await visit("/");
			await page.evaluate((value) => {
				localStorage.setItem("chama-docs-theme", value);
			}, theme);
			for (const width of [1440, 390]) {
				await page.setViewportSize({ width, height: 1000 });
				for (const route of [
					"/",
					"/apresentacao",
					...steps.map((step) => `/apresentacao/${step}`),
					"/engineering/process",
				]) {
					await visit(route);
					await expect(page.locator("html")).toHaveAttribute(
						"data-chama-theme",
						theme,
					);
					assert.equal(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
						true,
						`Overflow ${route}`,
					);
					assert.equal(await page.locator("main").count(), 1);
					assert.equal(
						await page.evaluate(
							() =>
								document.fonts.check('550 32px "Chama Display"') &&
								document.fonts.check('400 16px "Manrope Variable"'),
						),
						true,
					);
					await audit(`${theme}-${width}-${route}`);
					if (
						[
							"/",
							"/apresentacao/problema",
							"/apresentacao/solucao",
							"/apresentacao/construcao",
						].includes(route)
					)
						await page.screenshot({
							path: `${output}/${theme}-${width}-${route === "/" ? "home" : route.split("/").at(-1)}.png`,
							fullPage: true,
						});
					report.checks.push(
						`Layout, images, fonts and Axe ${theme} ${width} ${route}`,
					);
					console.log(`PASS ${theme} ${width} ${route}`);
				}
			}
		}
	}
	if (part !== "layout") {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await visit("/");
		await page
			.getByRole("main")
			.getByRole("link", { name: "Apresentar o case" })
			.click();
		await expect(page).toHaveURL(`${origin}/apresentacao`);
		await expect(page.locator("h1")).toBeFocused();
		for (let index = 0; index < steps.length; index++) {
			const chapters = page.getByRole("navigation", {
				name: "Etapas da apresentação",
			});
			await expect(chapters.getByRole("link")).toHaveCount(6);
			await expect(chapters.locator('[aria-current="page"]')).toHaveCount(1);
			assert.ok(
				(
					await chapters.locator('[aria-current="page"]').getAttribute("href")
				).endsWith(steps[index]),
			);
			if (index < steps.length - 1) {
				await page
					.getByRole("navigation", { name: "Continuar apresentação" })
					.getByRole("link")
					.last()
					.focus();
				await page.keyboard.press("Enter");
				await expect(page).toHaveURL(
					`${origin}/apresentacao/${steps[index + 1]}`,
				);
				await expect(page.locator("h1")).toBeFocused();
			}
		}
		await page.goBack();
		await expect(page).toHaveURL(`${origin}/apresentacao/construcao`);
		await page.reload();
		await expect(
			page.getByRole("heading", { name: "IA propõe. O critério decide." }),
		).toBeVisible();
		const oldTheme = await page
			.locator("html")
			.getAttribute("data-chama-theme");
		await page.getByRole("switch", { name: "Tema escuro" }).click();
		await expect(page.locator("html")).toHaveAttribute(
			"data-chama-theme",
			oldTheme === "dark" ? "light" : "dark",
		);
		await page.getByRole("link", { name: "Voltar à Central" }).click();
		await page.reload();
		await expect(page.locator("html")).toHaveAttribute(
			"data-chama-theme",
			oldTheme === "dark" ? "light" : "dark",
		);
		report.checks.push(
			"Home entry, keyboard progression, focus, browser history, deep reload and shared theme persistence",
		);
		await visit("/apresentacao/solucao");
		await page.locator(".presentation-detail summary").click();
		await expect(page.locator(".presentation-detail ol li")).toHaveCount(4);
		await audit("demo-guide-expanded");
		const demos = await page.locator(".demo-links a").evaluateAll((nodes) =>
			nodes.map((node) => ({
				href: node.href,
				target: node.target,
				rel: node.rel,
			})),
		);
		assert.equal(demos.length, 3);
		assert.equal(new Set(demos.map((demo) => new URL(demo.href).port)).size, 3);
		assert.ok(
			demos.every(
				(demo) => demo.target === "_blank" && demo.rel.includes("noreferrer"),
			),
		);
		if (!new URL(origin).hostname.match(/^(localhost|127\.0\.0\.1)$/)) {
			for (const demo of demos) {
				const response = await context.request.get(demo.href);
				assert.equal(response.status(), 200);
				assert.match(await response.text(), /<div id="root">/);
			}
		}
		report.checks.push(
			"Four-step live-demo guide and three independent app destinations",
		);
		await page.setViewportSize({ width: 390, height: 844 });
		await visit("/foundations");
		const toc = page.locator(".docs-mobile-toc");
		await expect(toc).not.toHaveAttribute("open", "");
		assert.ok(
			(await page.locator("h1").boundingBox()).y < (await toc.boundingBox()).y,
		);
		await toc.locator("summary").focus();
		await page.keyboard.press("Enter");
		await expect(toc).toHaveAttribute("open", "");
		await toc.getByRole("link", { name: "Tokens em uso" }).click();
		await expect(page).toHaveURL(`${origin}/foundations#tokens`);
		await page.getByRole("button", { name: "Menu", exact: true }).click();
		const navigation = page.getByRole("navigation", {
			name: "Documentação",
			exact: true,
		});
		await navigation.getByRole("link", { name: "Apresentar o case" }).focus();
		await page.keyboard.press("Escape");
		await expect(
			page.getByRole("button", { name: "Menu", exact: true }),
		).toBeFocused();
		await expect(
			page.getByRole("button", { name: "Menu", exact: true }),
		).toHaveAttribute("aria-expanded", "false");
		await audit("mobile-toc-and-menu");
		await visit("/rules");
		const rulesRegion = page.getByRole("region", {
			name: "Regras canônicas completas",
		});
		await rulesRegion.focus();
		await page.keyboard.press("ArrowDown");
		await expect
			.poll(() => rulesRegion.evaluate((element) => element.scrollTop))
			.toBeGreaterThan(0);
		await audit("keyboard-readable-canonical-rules");
		await visit("/components");
		await expect(page.locator(".brand-chapter-grid a")).toHaveCount(15);
		await visit("/apresentacao/evidencias");
		const evidence = await context.request.get(
			new URL(
				await page
					.getByRole("link", { name: /Consultar relatório técnico/ })
					.getAttribute("href"),
				origin,
			).href,
		);
		assert.equal(evidence.status(), 200);
		const evidenceReport = await evidence.json();
		assert.ok(evidenceReport.results.length >= 8);
		assert.ok(evidenceReport.results.every((result) => result.passed));
		report.checks.push(
			"Mobile index placement, keyboard disclosure/anchor, menu Escape/focus, 15-component catalogue and actual evidence JSON",
		);
	}
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	await writeFile(
		`${output}/${part}-report.json`,
		JSON.stringify(report, null, 2),
	);
	await browser.close();
}
console.log(
	JSON.stringify({
		passed: report.passed,
		checks: report.checks.length,
		audits: report.audits.length,
		errors: report.errors,
	}),
);
