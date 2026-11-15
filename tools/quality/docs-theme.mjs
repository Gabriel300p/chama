import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const ORIGIN = process.env.CHAMA_DOCS_ORIGIN ?? "http://localhost:4423";
const OUTPUT = "output/playwright/chama-docs-theme";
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
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
	if (message.type() === "error") errors.push(message.text());
});
const audits = [];
let passed = false;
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
	await page.goto(`${ORIGIN}/foundations`);
	const toggle = page.getByRole("switch", { name: "Tema escuro" });
	await expect(toggle).toHaveAttribute("aria-checked", "false");
	await toggle.focus();
	await page.keyboard.press("Space");
	await expect(toggle).toHaveAttribute("aria-checked", "true");
	await expect(toggle).toBeFocused();
	await expect(page.locator("html")).toHaveAttribute("data-docs-theme", "dark");
	await expect(
		page.getByRole("row").filter({ hasText: "--background" }),
	).toContainText("#14171c");
	await page.reload();
	await expect(toggle).toHaveAttribute("aria-checked", "true");
	const other = await context.newPage();
	await other.goto(ORIGIN);
	await toggle.click();
	await expect(other.locator("html")).toHaveAttribute(
		"data-docs-theme",
		"light",
	);
	await toggle.click();
	await expect(other.locator("html")).toHaveAttribute(
		"data-docs-theme",
		"dark",
	);
	await other.close();
	for (const width of [1440, 390]) {
		await page.setViewportSize({ width, height: 1000 });
		for (const route of [
			"/",
			"/brand",
			"/foundations",
			"/components/button",
			"/patterns/contact-request",
			"/rules",
		]) {
			await page.goto(ORIGIN + route);
			await expect(toggle).toHaveAttribute("aria-checked", "true");
			assert.ok(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
			);
			await audit(`${route}-${width}-dark`);
			if (route === "/" || route === "/components/button")
				await page.screenshot({
					path: `${OUTPUT}/${route === "/" ? "overview" : "button"}-${width}-dark.png`,
					fullPage: true,
				});
		}
	}
	await page.goto(`${ORIGIN}/components/button`);
	for (const variant of [
		"default",
		"destructive",
		"outline",
		"secondary",
		"ghost",
		"link",
		"simple",
	]) {
		await page.getByLabel("Variante", { exact: true }).selectOption(variant);
		await audit(`button-${variant}-dark`);
	}
	await toggle.click();
	await expect(toggle).toHaveAttribute("aria-checked", "false");
	await audit("button-light");
	await page.reload();
	await expect(toggle).toHaveAttribute("aria-checked", "false");
	await page.getByRole("button", { name: "Menu", exact: true }).click();
	await expect(
		page.getByRole("navigation", { name: "Documentação", exact: true }),
	).toBeVisible();
	await page
		.getByRole("navigation", { name: "Documentação", exact: true })
		.getByRole("link", { name: "Fundamentos", exact: true })
		.click();
	await expect(toggle).toHaveAttribute("aria-checked", "false");
	const blocked = await browser.newContext();
	await blocked.addInitScript(() => {
		Object.defineProperty(window, "localStorage", {
			get() {
				throw new DOMException("Blocked", "SecurityError");
			},
		});
	});
	const blockedPage = await blocked.newPage();
	await blockedPage.goto(ORIGIN);
	await blockedPage.getByRole("switch", { name: "Tema escuro" }).click();
	await expect(blockedPage.locator("html")).toHaveAttribute(
		"data-docs-theme",
		"dark",
	);
	await blocked.close();
	assert.deepEqual(errors, []);
	passed = true;
} finally {
	await writeFile(
		`${OUTPUT}/report.json`,
		JSON.stringify(
			{
				passed,
				origin: ORIGIN,
				checkedAt: new Date().toISOString(),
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
	`PASS theme switch, persistence, keyboard, storage fallback, responsive layout and ${audits.length} Axe audits`,
);
