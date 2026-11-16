import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_TECHNICAL_ORIGIN ?? "http://127.0.0.1:4678";
const output =
	process.env.CHAMA_TECHNICAL_OUTPUT ?? "output/technical-sheets/browser";
const routes = [
	[
		"/engineering/architecture",
		"Arquitetura da API e dos apps",
		"docs/architecture/public-demo.md",
		"docs/templates/ficha-tecnica.md",
	],
	[
		"/engineering/technologies",
		"Ficha de tecnologias",
		"docs/engineering/technologies-complete.generated.md",
		"docs/templates/ficha-tecnologias.md",
	],
	[
		"/engineering/process",
		"Ficha de inteligência artificial",
		"docs/engineering/ai.md",
		"docs/templates/ficha-ia.md",
	],
];
await mkdir(output, { recursive: true });
const report = {
	origin,
	checkedAt: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	passed: false,
};
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	reducedMotion: "reduce",
	locale: "pt-BR",
});
const page = await context.newPage();
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("console", (message) => {
	if (message.type() === "error") report.errors.push(message.text());
});
page.on("response", (response) => {
	if (response.status() >= 400 && new URL(response.url()).origin === origin)
		report.errors.push(
			`${response.status()} ${new URL(response.url()).pathname}`,
		);
});
async function visit(path, title) {
	await page.goto(origin + path, { waitUntil: "networkidle" });
	await expect(page.locator("h1")).toHaveText(title);
	await page.evaluate(() => document.fonts.ready);
}
async function downloadMatches(label, file) {
	const href = await page
		.getByRole("link", { name: label, exact: true })
		.getAttribute("href");
	const response = await context.request.get(new URL(href, origin).href);
	assert.equal(response.status(), 200);
	assert.equal(await response.text(), await readFile(file, "utf8"));
}
try {
	for (const [path, title, markdown, template] of routes) {
		await visit(path, title);
		await downloadMatches("Baixar conteúdo desta ficha · Markdown", markdown);
		await downloadMatches("Baixar template padrão · Markdown", template);
		await downloadMatches(
			"Baixar proveniência da conferência · JSON",
			"docs/engineering/sources.json",
		);
		assert.equal(await page.locator("#fontes tbody tr").count(), 5);
		for (const theme of ["light", "dark"]) {
			const toggle = page.getByRole("switch", {
				name: "Tema escuro",
				exact: true,
			});
			if (
				(await toggle.getAttribute("aria-checked")) !== String(theme === "dark")
			)
				await toggle.click();
			for (const width of [1440, 390, 320]) {
				await page.setViewportSize({ width, height: 1000 });
				await expect(page.locator("h1")).toBeVisible();
				assert.equal(
					await page.evaluate(
						() => document.documentElement.scrollWidth > innerWidth,
					),
					false,
					`${path} overflow ${theme}/${width}`,
				);
				if (width !== 320)
					await page.screenshot({
						path: resolve(
							output,
							`${path.split("/").at(-1)}-${theme}-${width}.png`,
						),
					});
			}
			const result = await new AxeBuilder({ page })
				.withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
				.analyze();
			const violations = result.violations.map((violation) => ({
				id: violation.id,
				targets: violation.nodes.map((node) => node.target),
			}));
			report.audits.push({ path, theme, violations });
			assert.deepEqual(violations, []);
		}
		report.checks.push(
			`${path}: source/template/provenance downloads match; both themes at 320/390/1440px; Axe`,
		);
	}
	await page.setViewportSize({ width: 1440, height: 1000 });
	await visit("/engineering/architecture", routes[0][1]);
	await page
		.locator("#mapa-da-execucao")
		.screenshot({ path: resolve(output, "execution-map.png") });
	await expect(page.locator(".diagram-explorer")).toHaveCount(0);
	await page
		.getByText("Consultar os diagramas de origem A01–A03", { exact: true })
		.click();
	await expect(page.locator(".diagram-explorer")).toHaveAttribute(
		"data-sheet",
		"A01",
	);
	await expect(
		page.getByText("Marco 02 v0.5 · proposta histórica.", { exact: false }),
	).toBeVisible();
	await visit("/engineering/architecture#diagram-A02", routes[0][1]);
	await expect(page.locator(".diagram-explorer")).toHaveAttribute(
		"data-sheet",
		"A02",
	);
	report.checks.push(
		"historical diagrams are explicit, loaded on request; existing A02 hash selects the historical sheet",
	);
	await visit("/engineering/technologies", routes[1][1]);
	await page
		.locator("#inventario-por-responsabilidade > div > div")
		.first()
		.screenshot({ path: resolve(output, "technology-table.png") });
	const inventory = JSON.parse(
		await readFile("docs/engineering/technologies.generated.json", "utf8"),
	);
	assert.equal(
		await page.locator("#inventario-por-responsabilidade tbody tr").count(),
		inventory.technologies.length,
	);
	for (const entry of inventory.technologies)
		await expect(
			page.locator("#inventario-por-responsabilidade tbody tr").filter({
				has: page.locator("code", {
					hasText: new RegExp(
						`^${entry.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
					),
				}),
			}),
		).toContainText(`Resolvida: ${entry.resolved}`);
	await page
		.locator(".docs-nav")
		.getByRole("link", {
			name: "Ficha de inteligência artificial",
			exact: true,
		})
		.click();
	await expect(page.locator("h1")).toHaveText(routes[2][1]);
	await expect(page.locator("main")).toBeFocused();
	await expect(page.locator("#ia-dentro-do-produto")).toContainText(
		"Não implementado",
	);
	await page
		.locator("#fontes")
		.getByRole("link", { name: "Arquitetura", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText(routes[0][1]);
	report.checks.push(
		"23 versioned technology rows; navigation between sheets, focus and distinction of planned AI",
	);
	for (const path of [
		"/",
		"/product/overview",
		"/product/delivery",
		"/engineering/entregador",
		"/design/evolution/entregador",
		"/brand",
		"/components",
	]) {
		await page.goto(origin + path, { waitUntil: "networkidle" });
		await expect(page.locator("h1")).toBeVisible();
		await expect(
			page.getByRole("heading", { name: "Página não encontrada", exact: true }),
		).toHaveCount(0);
	}
	await page.goto(`${origin}/apresentacao/construcao`, {
		waitUntil: "networkidle",
	});
	await expect(page).toHaveURL(`${origin}/engineering/process`);
	await expect(page.locator("h1")).toHaveText(routes[2][1]);
	report.checks.push(
		"published Central structure, courier chapters and legacy presentation redirect preserved",
	);
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	await writeFile(
		resolve(output, "report.json"),
		`${JSON.stringify(report, null, 2)}\n`,
	);
	await browser.close();
}
console.log(
	JSON.stringify({
		passed: report.passed,
		checks: report.checks.length,
		audits: report.audits.length,
		output,
	}),
);
