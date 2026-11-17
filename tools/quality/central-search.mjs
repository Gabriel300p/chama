import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4693";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/central-search/browser";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const report = {
	origin,
	at: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	passed: false,
};
try {
	for (const reducedMotion of ["reduce", "no-preference"])
		for (const width of [390, 1440]) {
			const context = await browser.newContext({
				viewport: { width, height: width < 761 ? 844 : 900 },
				reducedMotion,
			});
			const page = await context.newPage();
			page.on("pageerror", (error) => report.errors.push(error.message));
			const requests = [];
			page.on("request", (request) => requests.push(request.url()));
			const trigger = page.getByRole("button", {
				name: "Pesquisar na Central",
				exact: true,
			});
			const input = page.getByRole("combobox", {
				name: "Pesquisar na Central",
				exact: true,
			});
			const options = page.getByRole("option");
			const nav = page.locator("#docs-navigation");
			async function query(text) {
				await input.fill(text);
				await expect(options.first()).toBeVisible();
			}
			async function audit(name) {
				const result = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
					.analyze();
				const violations = result.violations.map((v) => ({
					id: v.id,
					targets: v.nodes.map((n) => n.target),
				}));
				report.audits.push({ name, width, reducedMotion, violations });
				assert.deepEqual(violations, []);
			}
			async function selected(path, id) {
				await expect(page).toHaveURL(`${origin}${path}${id ? `#${id}` : ""}`);
				await expect(page.getByRole("dialog")).toHaveCount(0);
				await expect(
					page.locator(id ? `main #${id}` : "main h1"),
				).toBeFocused();
				const target = page.locator(id ? `main #${id}` : "main h1");
				assert.ok((await target.boundingBox()).y >= 0);
				if (width < 761)
					await page.getByRole("button", { name: "Menu", exact: true }).click();
				await expect(nav.locator('a[aria-current="page"]')).toBeVisible();
				await expect(nav.locator('a[aria-current="page"]')).toBeInViewport({
					ratio: 1,
				});
			}
			await page.goto(`${origin}/product/overview`);
			await page.locator("main h1").waitFor();
			assert.ok(
				!requests.some((url) =>
					/central-search-index-.*\.json|SearchPanel-/.test(url),
				),
				"Search must not load before opening",
			);
			for (const button of await nav.locator("button[aria-controls]").all())
				await expect(button).toHaveAttribute("aria-expanded", "false");
			await trigger.click();
			await expect(input).toBeFocused();
			await expect(
				page.getByText("Digite pelo menos dois caracteres", { exact: false }),
			).toBeVisible();
			await query("confirmação");
			const accented = await options.evaluateAll((nodes) =>
				nodes.map((node) => node.getAttribute("data-value")),
			);
			await query("CONFIRMACAO");
			assert.deepEqual(
				await options.evaluateAll((nodes) =>
					nodes.map((node) => node.getAttribute("data-value")),
				),
				accented,
			);
			assert.ok((await options.count()) <= 12);
			await query("IA");
			for (const text of await options.allTextContents())
				assert.match(text, /\bIA\b/i);
			await input.fill("zzzinexistente999");
			await expect(
				page.getByText("Nenhum resultado", { exact: false }),
			).toBeVisible();
			await page.keyboard.press("Escape");
			await expect(trigger).toBeFocused();
			await page.keyboard.press("Control+k");
			await expect(input).toBeFocused();
			await query("refatoração");
			await audit("search-results");
			await page.screenshot({
				path: `${output}/search-${width}-${reducedMotion}.png`,
			});
			const engineering = options.filter({ hasText: "Engenharia" }).first();
			const value = await engineering.getAttribute("data-value");
			const [path, id] = value.split("#");
			await engineering.click();
			await selected(path, id);
			await expect(
				nav.getByRole("button", { name: "Engenharia", exact: true }),
			).toHaveAttribute("aria-expanded", "true");
			await nav
				.getByRole("button", { name: "Engenharia", exact: true })
				.click();
			if (width < 761)
				await page.getByRole("button", { name: "Menu", exact: true }).click();
			await page.keyboard.press("Meta+k");
			await query("refatoração");
			const same = page.locator(`[role="option"][data-value="${value}"]`);
			await same.click();
			await selected(path, id);
			await expect(
				nav.getByRole("button", { name: "Engenharia", exact: true }),
			).toHaveAttribute("aria-expanded", "true");
			if (width < 761)
				await page.getByRole("button", { name: "Menu", exact: true }).click();
			await page.keyboard.press("Control+k");
			await query("perfil");
			const backlog = page
				.locator('[role="option"][data-value^="/product/backlog/"]')
				.first();
			const [backlogPath, backlogId] = (
				await backlog.getAttribute("data-value")
			).split("#");
			await backlog.click();
			await selected(backlogPath, backlogId);
			await expect(nav.locator('a[aria-current="page"]')).toHaveAttribute(
				"href",
				"/product/backlog",
			);
			if (width < 761)
				await page.getByRole("button", { name: "Menu", exact: true }).click();
			await page.keyboard.press("Control+k");
			await query("dependências");
			const detailField = page
				.locator('[role="option"][data-value$="#dependencias"]')
				.first();
			if (await detailField.count()) {
				const [fieldPath, fieldId] = (
					await detailField.getAttribute("data-value")
				).split("#");
				await detailField.click();
				await selected(fieldPath, fieldId);
				await expect(
					page
						.locator("main details")
						.filter({ has: page.locator("#dependencias") }),
				).toHaveAttribute("open", "");
			} else await page.keyboard.press("Escape");
			await page.goBack();
			await page.locator("main h1").waitFor();
			await audit("after-selection");
			report.checks.push({
				width,
				reducedMotion,
				name: "Lazy loading, accents, ranking, empty state, shortcuts, focus, pointer/keyboard selection, same-page reveal, backlog fields, menu and history",
			});
			await context.close();
		}
	for (const width of [320, 760, 768, 1024])
		for (const theme of ["light", "dark"]) {
			const context = await browser.newContext({
				viewport: { width, height: width === 320 ? 640 : 900 },
				reducedMotion: "reduce",
			});
			const page = await context.newPage();
			await page.addInitScript(
				(theme) => localStorage.setItem("chama-docs-theme", theme),
				theme,
			);
			await page.goto(origin);
			await page.locator("main h1").waitFor();
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth,
				),
				false,
			);
			const header = page.locator(".docs-shell > header");
			assert.equal((await header.boundingBox()).height, 80);
			await page
				.getByRole("button", { name: "Pesquisar na Central", exact: true })
				.click();
			await page.getByRole("combobox").fill("contato");
			await expect(page.getByRole("option").first()).toBeVisible();
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth,
				),
				false,
			);
			const dialog = await page.getByRole("dialog").boundingBox();
			assert.ok(dialog.x >= 0 && dialog.x + dialog.width <= width);
			await page.screenshot({
				path: `${output}/responsive-${width}-${theme}.png`,
			});
			const axe = await new AxeBuilder({ page })
				.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
				.analyze();
			report.audits.push({
				width,
				theme,
				violations: axe.violations.map((v) => ({
					id: v.id,
					targets: v.nodes.map((n) => n.target),
				})),
			});
			assert.deepEqual(axe.violations, []);
			if (width === 320) {
				await page.setViewportSize({ width, height: 420 });
				await expect(page.getByRole("combobox")).toBeInViewport({ ratio: 1 });
				await expect
					.poll(async () => {
						const r = await page.getByRole("dialog").boundingBox();
						return r.y + r.height <= 421;
					})
					.toBe(true);
			}
			report.checks.push({
				width,
				theme,
				name: "Responsive header, dialog, overflow, contrast and short viewport",
			});
			await context.close();
		}
	// Fail the static JSON request once, then recover through the visible retry action.
	const page = await browser.newPage();
	let attempts = 0;
	await page.route("**/assets/central-search-index-*.json", async (route) => {
		if (++attempts === 1)
			await route.fulfill({ status: 503, body: "Unavailable" });
		else await route.continue();
	});
	await page.goto(origin);
	await page
		.getByRole("button", { name: "Pesquisar na Central", exact: true })
		.click();
	await expect(page.getByRole("alert")).toHaveText(
		"Não foi possível carregar a pesquisa.",
	);
	await page
		.getByRole("button", { name: "Tentar novamente", exact: true })
		.click();
	await page.getByRole("combobox").fill("contato");
	await expect(page.getByRole("option").first()).toBeVisible();
	assert.equal(attempts, 2);
	report.checks.push({ name: "Static-index failure recovers with retry" });
	await page.close();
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
	}),
);
