import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4682";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/central-review/browser";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1100 },
	reducedMotion: "reduce",
});
const page = await context.newPage();
const report = {
	origin,
	at: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	passed: false,
};
page.on("pageerror", (e) => report.errors.push(e.message));
page.on("response", (r) => {
	if (r.status() >= 400 && new URL(r.url()).origin === origin)
		report.errors.push(`${r.status()} ${r.url()}`);
});
async function visit(path = "/") {
	await page.goto(origin + path);
	await expect(page.locator("main h1")).toHaveCount(1);
	await page.evaluate(() => document.fonts.ready);
}
async function assertClosed() {
	const buttons = page.locator("#docs-navigation button[aria-controls]");
	assert.ok((await buttons.count()) >= 8);
	for (const button of await buttons.all()) {
		await expect(button).toHaveAttribute("aria-expanded", "false");
		const id = await button.getAttribute("aria-controls");
		assert.ok(!/\s/.test(id));
		await expect(page.locator(`[id="${id}"]`)).toHaveAttribute("inert", "");
	}
}
async function menu() {
	const button = page.getByRole("button", { name: "Menu", exact: true });
	if (
		(await button.isVisible()) &&
		(await button.getAttribute("aria-expanded")) === "false"
	)
		await button.click();
	return page.locator("#docs-navigation");
}
async function audit(name) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	const violations = result.violations.map((v) => ({
		id: v.id,
		targets: v.nodes.map((n) => n.target),
	}));
	report.audits.push({ name, violations });
	assert.deepEqual(violations, [], name);
}
try {
	await visit();
	for (const theme of ["dark", "light"]) {
		await page.evaluate(
			(t) => localStorage.setItem("chama-docs-theme", t),
			theme,
		);
		for (const width of [320, 390, 760, 761, 768, 1024, 1440, 1920]) {
			await page.setViewportSize({ width, height: 1100 });
			await visit();
			await assertClosed();
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth + 1,
				),
				false,
			);
			const nav = await menu();
			await expect(nav.locator('a[href="/"] svg')).toHaveCount(1);
			await expect(nav.locator(".docs-nav-group a svg")).toHaveCount(0);
			await expect(nav.locator(":scope > footer:last-child a svg")).toHaveCount(
				1,
			);
			await expect(nav.locator(":scope > footer:last-child a")).toHaveText(
				"Landing da marca",
			);
			const colors = await page.evaluate(() => ({
				landing: getComputedStyle(
					document.querySelector("#docs-navigation footer a"),
				).color,
				brand: getComputedStyle(
					document.querySelector(
						'[data-central-home] a[href="/product/overview"]',
					),
				).color,
			}));
			assert.equal(
				colors.landing,
				colors.brand,
				"Landing uses the orange brand link color",
			);
			assert.equal(
				await nav.evaluate((e) => e.scrollWidth > e.clientWidth + 1),
				false,
			);
			if (width === 1440 || width === 390) {
				await audit(`closed-menu/${theme}/${width}`);
				await page.screenshot({
					path: `${output}/closed-menu-${theme}-${width}.png`,
				});
			}
		}
	}
	report.checks.push(
		"All groups and sections closed on reload; eight widths, both themes, 760/761 breakpoint, page and sidebar overflow, section icons and footer landing",
	);
	await page.setViewportSize({ width: 1440, height: 1100 });
	for (const path of [
		"/product/overview",
		"/patterns/contact-request",
		"/components/button",
		"/brand/movimento",
		"/product/backlog/chat-com-ia",
		"/engineering/central",
	]) {
		await visit(path);
		await assertClosed();
	}
	await visit();
	const nav = await menu();
	const product = nav.getByRole("button", { name: "Produto", exact: true });
	await product.focus();
	await page.keyboard.press("Enter");
	await expect(product).toHaveAttribute("aria-expanded", "true");
	await nav
		.getByRole("link", { name: "Visão do produto", exact: true })
		.click();
	await expect(product).toHaveAttribute("aria-expanded", "true");
	await expect(page.locator("main")).toBeFocused();
	await page.goBack();
	await expect(product).toHaveAttribute("aria-expanded", "true");
	await page.reload();
	await assertClosed();
	report.checks.push(
		"Deep URLs never auto-expand; explicit choice persists across SPA navigation and history, reload resets it",
	);
	await visit("/components");
	const scripts = () =>
		page.evaluate(() =>
			performance
				.getEntriesByType("resource")
				.filter((r) => r.name.endsWith(".js"))
				.map((r) => new URL(r.name).pathname),
		);
	assert.ok(
		!(await scripts()).some((path) => /Demo-/.test(path)),
		"catalog does not load interactive demos",
	);
	await page.goto(origin + "/components/select");
	await expect(page.locator('[data-component-demo="select"]')).toBeVisible();
	await page
		.getByRole("combobox", { name: "Situação de exemplo" })
		.selectOption("attended");
	await expect(page.locator("output")).toContainText("conversa confirmada");
	await page.getByRole("checkbox", { name: "Desabilitar seleção" }).check();
	await expect(page.getByRole("combobox")).toBeDisabled();
	assert.ok((await scripts()).some((path) => /SelectDemo-/.test(path)));
	assert.ok(!(await scripts()).some((path) => /DataTableDemo-/.test(path)));
	for (const id of [
		"brand",
		"textarea",
		"field",
		"modal",
		"pagination",
		"metric-card",
		"contact-detail",
		"app-home-header",
		"dashboard-shell",
		"state-transition",
		"data-table",
		"data-pagination",
		"text-filter",
		"select-filter",
		"filter-toolbar",
		"column-visibility",
		"export-csv",
		"toast",
		"service-notice",
	]) {
		await visit(`/components/${id}`);
		await expect(page.locator(`[data-component-demo="${id}"]`)).toBeVisible();
	}
	report.checks.push(
		"Catalog has no demo imports; Select alone loads on demand and stays interactive; all 20 deferred demos render",
	);
	for (const theme of ["dark", "light"]) {
		await page.evaluate(
			(t) => localStorage.setItem("chama-docs-theme", t),
			theme,
		);
		for (const width of [1440, 390, 320]) {
			await page.setViewportSize({ width, height: 1100 });
			await visit("/engineering/central");
			await assertClosed();
			await expect(page.locator("h1")).toHaveText(
				"Clareza para continuar evoluindo.",
			);
			assert.ok((await page.locator(".document-code").count()) >= 6);
			const ids = await page
				.locator("article > section")
				.evaluateAll((nodes) => nodes.map((n) => n.id));
			assert.equal(new Set(ids).size, ids.length);
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth + 1,
				),
				false,
			);
			if (width !== 320) {
				await audit(`central/${theme}/${width}`);
				await page.screenshot({
					path: `${output}/central-${theme}-${width}.png`,
				});
			}
		}
	}
	for (const [filename, source] of [
		["central-avaliacao.md", "docs/architecture/central-refatoracao.md"],
		[
			"central-benchmark.json",
			"docs/evidence/chama-central-review/benchmark.json",
		],
	]) {
		const href = await page
			.locator(`a[download="${filename}"]`)
			.getAttribute("href");
		const response = await context.request.get(new URL(href, origin).href);
		assert.equal(response.status(), 200);
		assert.equal(await response.text(), await readFile(source, "utf8"));
	}
	report.checks.push(
		"New chapter: literal before/after, unique anchors, mobile code/table scrolling, both themes, two source-identical downloads",
	);
	await page.setViewportSize({ width: 1440, height: 1100 });
	await visit();
	await expect(page.locator("[data-scroll-scene]")).toHaveCount(0);
	await expect(page.locator("[data-static-scene]")).toHaveCount(3);
	assert.ok(
		(
			await page
				.locator(".app-card img")
				.evaluateAll((images) => images.map((image) => image.src))
		).every((src) => src.endsWith(".webp")),
	);
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await expect(page.locator("[data-scroll-scene]")).toHaveCount(3);
	await page.emulateMedia({ reducedMotion: "reduce" });
	await expect(page.locator("[data-scroll-scene]")).toHaveCount(0);
	await expect(page.locator("[data-static-scene]")).toHaveCount(3);
	await page.getByRole("switch", { name: "Tema escuro", exact: true }).click();
	await expect(
		page.getByRole("switch", { name: "Tema escuro", exact: true }),
	).toHaveAttribute("aria-checked", "true");
	report.checks.push(
		"Live reduced motion replaces scroll scenes with resting WebP layers and theme toggle remains interactive",
	);
	await page.route("**/*loja-base*.webp", (route) => route.abort());
	await visit();
	const fallback = page.locator('.app-card[data-app="loja"] img');
	await expect(fallback).toHaveCount(1);
	await expect
		.poll(() =>
			fallback.evaluate((image) => image.complete && image.naturalWidth > 0),
		)
		.toBe(true);
	assert.ok((await fallback.getAttribute("src")).endsWith(".png"));
	await page.unroute("**/*loja-base*.webp");
	report.checks.push(
		"A failed WebP layer falls back once to the preserved original PNG",
	);
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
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
