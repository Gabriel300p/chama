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
		page.getByRole("row").filter({ hasText: "--chama-ui-background" }),
	).toContainText("#121212");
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
		.getByRole("button", { name: "Fundamentos", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Documentação", exact: true })
		.getByRole("link", { name: "Visão e tokens", exact: true })
		.click();
	await expect(toggle).toHaveAttribute("aria-checked", "false");

	const animatedContext = await browser.newContext({
		viewport: { width: 390, height: 844 },
		reducedMotion: "no-preference",
	});
	const animatedPage = await animatedContext.newPage();
	animatedPage.on("pageerror", (error) => errors.push(error.message));
	await animatedPage.goto(ORIGIN);
	const animatedToggle = animatedPage.getByRole("switch", {
		name: "Tema escuro",
	});
	const sample = () =>
		animatedPage.evaluate(() => ({
			color: getComputedStyle(document.body).backgroundColor,
			moon: document
				.querySelector(".docs-theme-toggle svg path:last-child")
				?.getAttribute("style"),
		}));
	const initial = await sample();
	await animatedToggle.click();
	await animatedPage.waitForTimeout(180);
	const middle = await sample();
	await animatedPage.waitForTimeout(650);
	const final = await sample();
	assert.notEqual(initial.color, middle.color);
	assert.notEqual(
		middle.color,
		final.color,
		"Colors should interpolate before settling",
	);
	assert.notEqual(initial.moon, final.moon, "Sun/moon paths should animate");
	assert.equal(
		await animatedPage
			.locator("html")
			.evaluate((el) => el.classList.contains("docs-theme-changing")),
		false,
	);
	await animatedPage.screenshot({
		path: `${OUTPUT}/animated-toggle-dark-mobile.png`,
		fullPage: true,
	});
	await animatedToggle.click();
	await animatedPage.waitForTimeout(120);
	await animatedToggle.click();
	await animatedPage.waitForTimeout(850);
	await expect(animatedToggle).toHaveAttribute("aria-checked", "true");
	assert.equal(
		(await sample()).color,
		final.color,
		"Rapid toggles must settle at the selected theme",
	);
	await animatedContext.close();
	const reducedDuration = await toggle.evaluate(
		(el) => getComputedStyle(el).transitionDuration,
	);
	assert.ok(
		reducedDuration.split(",").every((value) => parseFloat(value) < 0.01),
	);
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
