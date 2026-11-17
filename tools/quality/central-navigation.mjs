import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4689";
const output =
	process.env.CHAMA_QA_OUTPUT ?? "output/central-navigation/browser";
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
			page.on("pageerror", (e) => report.errors.push(e.message));
			const nav = page.locator("#docs-navigation");
			const menu = page.getByRole("button", { name: "Menu", exact: true });
			async function visit(path) {
				await page.goto(origin + path);
				await page.locator("main h1").waitFor();
				await page.evaluate(() => document.fonts.ready);
			}
			async function reveal() {
				if (
					(await menu.isVisible()) &&
					(await menu.getAttribute("aria-expanded")) === "false"
				)
					await menu.click();
			}
			async function closeMobile() {
				if (
					(await menu.isVisible()) &&
					(await menu.getAttribute("aria-expanded")) === "true"
				)
					await menu.click();
			}
			async function closed() {
				for (const b of await nav.locator("button[aria-controls]").all())
					await expect(b).toHaveAttribute("aria-expanded", "false");
			}
			async function branch(path, ids) {
				await reveal();
				for (const b of await nav.locator("button[aria-controls]").all())
					await expect(b).toHaveAttribute(
						"aria-expanded",
						ids.includes(await b.getAttribute("aria-controls"))
							? "true"
							: "false",
					);
				const current = nav.locator('a[aria-current="page"]');
				await expect(current).toHaveAttribute("href", path);
				await expect(current).toBeVisible();
				await expect(current).toBeInViewport({ ratio: 1 });
			}
			async function route(path) {
				await page.waitForURL(origin + path);
				await page.locator("main h1").waitFor();
				if (width < 761)
					await expect(menu).toHaveAttribute("aria-expanded", "false");
				await expect(page.locator("main")).toBeFocused();
			}
			async function audit(name) {
				const r = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
					.analyze();
				const violations = r.violations.map((v) => ({
					id: v.id,
					targets: v.nodes.map((n) => n.target),
				}));
				report.audits.push({ name, width, reducedMotion, violations });
				assert.deepEqual(violations, []);
			}
			for (const path of [
				"/product/delivery",
				"/components/select",
				"/engineering/loja",
				"/apresentacao/construcao",
			]) {
				await visit(path);
				await closed();
			}
			await visit("/product/delivery");
			await reveal();
			await nav.getByRole("button", { name: "Produto", exact: true }).focus();
			await page.keyboard.press("Enter");
			await nav.getByRole("button", { name: "Design", exact: true }).click();
			await nav
				.getByRole("button", { name: "Componentes", exact: true })
				.click();
			await closeMobile();
			await page.locator('main a[href="/engineering/loja"]').first().click();
			await route("/engineering/loja");
			await branch("/engineering/loja", ["nav-engineering"]);
			await audit("product-to-engineering");
			await page.screenshot({
				path: `${output}/engineering-${width}-${reducedMotion}.png`,
			});
			await page.goBack();
			await route("/product/delivery");
			await branch("/product/delivery", ["nav-product"]);
			await page.goForward();
			await route("/engineering/loja");
			await branch("/engineering/loja", ["nav-engineering"]);
			await page.reload();
			await closed();
			report.checks.push({
				width,
				reducedMotion,
				name: "Initial/deep/redirect loads closed; content link replaces branch; history follows destination; reload closes",
			});
			await visit("/components/select");
			await reveal();
			await nav.getByRole("button", { name: "Design", exact: true }).click();
			await nav
				.getByRole("button", { name: "Componentes", exact: true })
				.click();
			await closeMobile();
			await page.locator('main a[href="/foundations"]').first().click();
			await route("/foundations");
			await branch("/foundations", ["nav-design", "nav-section-foundations"]);
			await audit("nested-section");
			await nav.getByRole("button", { name: "Design", exact: true }).click();
			await nav.getByRole("button", { name: "Produto", exact: true }).click();
			await closeMobile();
			const toc = page.locator(".docs-mobile-toc");
			if (await toc.isVisible()) await toc.locator("summary").click();
			const anchors = page.locator('main a[href="#adotar"]');
			for (const a of await anchors.all())
				if (await a.isVisible()) {
					await a.click();
					break;
				}
			await reveal();
			await expect(
				nav.getByRole("button", { name: "Produto", exact: true }),
			).toHaveAttribute("aria-expanded", "true");
			await expect(
				nav.getByRole("button", { name: "Design", exact: true }),
			).toHaveAttribute("aria-expanded", "false");
			await page.goBack();
			await page.goBack();
			await route("/components/select");
			await branch("/components/select", [
				"nav-design",
				"nav-section-components",
			]);
			await nav.locator('a[href="/"]').click();
			await route("/");
			await closed();
			report.checks.push({
				width,
				reducedMotion,
				name: "Nested section follows content link; hash preserves manual choice; history reopens initial branch; Home clears",
			});
			await visit("/product/backlog/chat-com-ia");
			await closed();
			await page.locator('main a[href="/product/backlog"]').first().click();
			await page.waitForURL((u) => u.pathname === "/product/backlog");
			await branch("/product/backlog", ["nav-product"]);
			await closeMobile();
			await page
				.locator('.docs-pagination a[href="/patterns/contact-request"]')
				.click();
			await route("/patterns/contact-request");
			await branch("/patterns/contact-request", ["nav-experience"]);
			if (width < 761) {
				await menu.focus();
				await page.keyboard.press("Escape");
				await expect(menu).toHaveAttribute("aria-expanded", "false");
				await menu.click();
				await expect(
					nav.getByRole("button", { name: "Experiência de uso", exact: true }),
				).toHaveAttribute("aria-expanded", "true");
			}
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth + 1,
				),
				false,
			);
			report.checks.push({
				width,
				reducedMotion,
				name: "Backlog detail selects parent; reading pagination changes group; mobile menu closes and reopening reveals selection",
			});
			await context.close();
		}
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
