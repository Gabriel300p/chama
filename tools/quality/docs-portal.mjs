import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { checkF01 } from "./docs-f01-checks.mjs";

const ORIGIN = process.env.CHAMA_DOCS_ORIGIN ?? "http://localhost:4423";
const PART = process.env.CHAMA_PORTAL_PART ?? "all";
assert.ok(
	[
		"all",
		"layout-desktop",
		"layout-mobile",
		"f01",
		"flows",
		"navigation",
	].includes(PART),
);
const THEME = process.env.CHAMA_PORTAL_THEME ?? "light";
const OUTPUT =
	process.env.CHAMA_PORTAL_OUTPUT ??
	`output/playwright/chama-product-central/${THEME}`;
const Routes = [
	"/",
	"/product/overview",
	"/product/journey",
	"/product/decisions",
	"/product/delivery",
	"/rules",
	"/brand",
	"/foundations",
	"/components/button",
	"/patterns/contact-request",
	"/patterns/return-and-confirm",
	"/patterns/admin-follow-up",
];
const FlowRoutes = [
	"/product/journey",
	"/patterns/contact-request",
	"/patterns/return-and-confirm",
	"/patterns/admin-follow-up",
];
const Sources = {
	"/product/journey": [
		"docs/entrega-chama/marco-02/pacotes/jornadas.pdf",
		"docs/entrega-chama/marco-02/pacotes/jornadas.zip",
	],
	"/patterns/contact-request": [
		"docs/entrega-chama/diagramas-v04/f01-solicitar-contato.pdf",
		"docs/entrega-chama/diagramas-v04/chama-marco-01.zip",
	],
	"/patterns/return-and-confirm": [
		"docs/entrega-chama/marco-02/pacotes/entregador.pdf",
		"docs/entrega-chama/marco-02/pacotes/entregador.zip",
	],
	"/patterns/admin-follow-up": [
		"docs/entrega-chama/marco-02/pacotes/operacao.pdf",
		"docs/entrega-chama/marco-02/pacotes/operacao.zip",
	],
};
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(ORIGIN).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	reducedMotion: "reduce",
	locale: "pt-BR",
});
await context.addInitScript(
	(theme) => localStorage.setItem("chama-docs-theme", theme),
	THEME,
);
const page = await context.newPage();
const errors = [];
const checks = [];
const audits = [];
let passed = false;
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
	if (message.type() === "error") errors.push(message.text());
});
page.on("response", (response) => {
	if (response.status() >= 400)
		errors.push(`${response.status()} ${response.url()}`);
});
async function visit(route) {
	await page.goto(ORIGIN + route);
	await expect(page.locator("h1")).toHaveCount(1);
	await page.evaluate(() => document.fonts.ready);
}
async function audit(name) {
	const { violations } = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	audits.push({ name, violations });
	assert.equal(
		violations.length,
		0,
		JSON.stringify(
			violations.map((v) => ({
				id: v.id,
				nodes: v.nodes.map((n) => ({
					target: n.target,
					failure: n.failureSummary,
				})),
			})),
		),
	);
}
try {
	for (const width of PART === "all"
		? [1440, 390]
		: PART === "layout-desktop"
			? [1440]
			: PART === "layout-mobile"
				? [390]
				: []) {
		await page.setViewportSize({ width, height: 1000 });
		for (const route of Routes) {
			await visit(route);
			assert.ok(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
				`Page overflow ${route} ${width}`,
			);
			await audit(`${route}-${width}`);
			console.log(`PASS ${route} ${width}px ${THEME}`);
			if (
				["/", "/product/journey", "/patterns/contact-request"].includes(route)
			)
				await page.screenshot({
					path: `${OUTPUT}/${route === "/" ? "case" : route.split("/").at(-1)}-${width}.png`,
					fullPage: true,
				});
		}
		checks.push(`All 12 routes, direct loads, layout and Axe at ${width}px`);
	}
	await page.setViewportSize({ width: 1440, height: 1000 });
	for (const route of FlowRoutes.filter(
		(route) =>
			PART === "all" ||
			(PART === "f01" && route === "/patterns/contact-request") ||
			(PART === "flows" && route !== "/patterns/contact-request"),
	)) {
		await visit(route);
		if (route === "/patterns/contact-request") {
			await checkF01(page, audit, OUTPUT);
		} else {
			const nodes = page.locator(".flow-node:visible");
			await expect(nodes).toHaveCount(6);
			for (let i = 0; i < 6; i++) {
				const node = nodes.nth(i);
				await node.click();
				await expect(node).toHaveAttribute("aria-pressed", "true");
				const title = await node.locator("strong").textContent();
				await expect(page.locator(".flow-detail h3")).toHaveText(title);
				await page.locator(".flow-detail summary").click();
				await expect(page.locator(".flow-exception").first()).toBeVisible();
			}
			const opener = page.getByRole("button", { name: "Ampliar diagrama" });
			await opener.click();
			const dialog = page.getByRole("dialog");
			await expect(dialog).toBeVisible();
			await dialog.locator(".flow-node").nth(1).focus();
			await page.keyboard.press("Enter");
			await expect(dialog.locator(".flow-node").nth(1)).toHaveAttribute(
				"aria-pressed",
				"true",
			);
			await audit(`${route}-expanded`);
			await page.keyboard.press("Escape");
			await expect(dialog).toHaveCount(0);
			await expect(opener).toBeFocused();
			await expect(nodes.nth(1)).toHaveAttribute("aria-pressed", "true");
			await page
				.getByText("Ler descrição completa sem interagir com o diagrama", {
					exact: true,
				})
				.click();
			await expect(page.locator(".flow-text li")).toHaveCount(6);
		}
		const downloads = await page
			.locator(`main a[download][href$=".pdf"], main a[download][href$=".zip"]`)
			.evaluateAll((links) => links.map((link) => link.href));
		assert.equal(downloads.length, 2);
		for (let i = 0; i < downloads.length; i++) {
			const actual = await page.evaluate(async (url) => {
				const response = await fetch(url);
				if (!response.ok) throw new Error(`Download ${response.status}`);
				const bytes = await response.arrayBuffer();
				const hash = Array.from(
					new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
				)
					.map((value) => value.toString(16).padStart(2, "0"))
					.join("");
				return hash;
			}, downloads[i]);
			const expected = createHash("sha256")
				.update(await readFile(Sources[route][i]))
				.digest("hex");
			assert.equal(actual, expected);
		}
		checks.push(
			`${route === "/patterns/contact-request" ? "28 nodes/27 edges, 3 complete sheets, parity, zoom/pan, continuities" : "6 steps, exceptions"}, keyboard, modal/focus, text alternative, PDF/ZIP hashes: ${route}`,
		);
	}
	if (PART === "all" || PART === "navigation") {
		await visit("/product/journey");
		const graph = page.locator(".flow-explorer");
		await expect(graph).toContainText(
			"O acompanhamento do Admin acontece em paralelo",
		);
		await visit("/patterns/return-and-confirm");
		await page.getByRole("button", { name: /Declarar a conversa/ }).click();
		await expect(page.locator(".flow-detail")).toContainText(
			"nenhuma ciência é exigida",
		);
		await visit("/rules");
		assert.equal(
			await page.getByTestId("canonical-rules").textContent(),
			await readFile("regras.md", "utf8"),
		);
		await visit("/product/decisions");
		await expect(
			page.getByTestId("canonical-decisions").locator("tbody tr"),
		).toHaveCount(9);
		await expect(page.getByTestId("canonical-decisions")).toContainText("D36");
		await page.setViewportSize({ width: 390, height: 844 });
		await visit("/patterns/contact-request");
		await page
			.locator(".f01-sheets button")
			.filter({ hasText: "F01.2" })
			.click();
		await page.locator('.f01-node[data-node="d-choice"]').focus();
		await page.keyboard.press("Enter");
		await expect(page.locator(".f01-detail h3")).toHaveText("Como continuar?");
		await page.getByRole("button", { name: "Ampliar diagrama" }).click();
		await audit("F01-mobile-expanded");
		await page.keyboard.press("Escape");
		await page.getByRole("button", { name: "Menu", exact: true }).click();
		const nav = page.getByRole("navigation", {
			name: "Documentação",
			exact: true,
		});
		await nav.getByRole("button", { name: "Componentes", exact: true }).click();
		await nav.getByRole("link", { name: "Button", exact: true }).click();
		await expect(page.locator("h1")).toHaveText("Button");
		await expect(page.locator("main")).toBeFocused();
		await expect(
			page.getByRole("button", { name: "Menu", exact: true }),
		).toHaveAttribute("aria-expanded", "false");
		await page.goBack();
		await expect(page.locator("h1")).toHaveText("Solicitar contato");
		await page.goForward();
		await page.reload();
		await expect(page.locator("h1")).toHaveText("Button");
		await page.getByTestId("button-demo").getByRole("button").click();
		await expect(page.getByRole("status")).toContainText("1 vez(es)");
		await page
			.getByRole("navigation", { name: "Continuar leitura" })
			.getByRole("link", { name: /Próximo/ })
			.click();
		await expect(page.locator("h1")).toHaveText("Solicitar contato");
		checks.push(
			"Canonical rules/decisions, invariants, mobile tree navigation, history, focus, real Button and reading order",
		);
	}
	assert.deepEqual(errors, []);
	passed = true;
} catch (error) {
	await page.screenshot({ path: `${OUTPUT}/failure.png`, fullPage: true });
	throw error;
} finally {
	await writeFile(
		`${OUTPUT}/report.json`,
		JSON.stringify(
			{
				passed,
				origin: ORIGIN,
				part: PART,
				theme: THEME,
				checkedAt: new Date().toISOString(),
				checks,
				audits,
				errors,
			},
			null,
			2,
		),
	);
	await browser.close();
}
console.log(
	`PASS product central ${THEME}: ${checks.length} groups; ${audits.length} Axe audits`,
);
