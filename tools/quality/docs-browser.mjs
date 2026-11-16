import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const OUTPUT = "output/playwright/chama-foundation-v01";
const ORIGIN = `http://localhost:${4323 + Number(process.env.CHAMA_QA_PORT_OFFSET ?? 100)}`;
const Paths = [
	"/",
	"/brand",
	"/foundations",
	"/components/button",
	"/patterns/contact-request",
	"/rules",
];
const errors = [];
const checks = [];
let passed = false;
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	reducedMotion: "reduce",
	locale: "pt-BR",
});
const page = await context.newPage();
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
	if (message.type() === "error") errors.push(message.text());
});
async function audit(name) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	await writeFile(
		`${OUTPUT}/axe-${name}.json`,
		JSON.stringify(result.violations, null, 2),
	);
	assert.equal(
		result.violations.length,
		0,
		JSON.stringify(
			result.violations.map((v) => ({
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
	for (const width of [1440, 390]) {
		await page.setViewportSize({ width, height: 1000 });
		for (const path of Paths) {
			await page.goto(ORIGIN + path);
			await expect(page.locator("h1")).toHaveCount(1);
			await page.evaluate(() => document.fonts.ready);
			const name = `${path === "/" ? "overview" : path.replaceAll("/", "-").slice(1)}-${width}`;
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
				true,
				`Overflow ${name}`,
			);
			await audit(name);
			await page.screenshot({ path: `${OUTPUT}/${name}.png`, fullPage: true });
			checks.push(`Route, layout and Axe: ${name}`);
		}
	}
	const rules = await readFile("docs/product/rules.md", "utf8");
	assert.equal(await page.getByTestId("canonical-rules").textContent(), rules);
	const downloadPromise = page.waitForEvent("download");
	await page.getByRole("link", { name: "Baixar regras.md" }).click();
	const download = await downloadPromise;
	assert.equal(await readFile(await download.path(), "utf8"), rules);
	checks.push("Canonical rules and download match source byte for byte");
	await page.getByRole("button", { name: "Menu", exact: true }).click();
	await expect(
		page.getByRole("button", { name: "Menu", exact: true }),
	).toHaveAttribute("aria-expanded", "true");
	await page
		.getByRole("navigation", { name: "Documentação", exact: true })
		.getByRole("button", { name: "Componentes", exact: true })
		.click();
	await page
		.getByRole("navigation", { name: "Documentação", exact: true })
		.getByRole("link", { name: "Button", exact: true })
		.click();
	await expect(page.locator("h1")).toHaveText("Button");
	await expect(page.locator("main")).toBeFocused();
	await expect(
		page.getByRole("button", { name: "Menu", exact: true }),
	).toHaveAttribute("aria-expanded", "false");
	await page.goBack();
	await expect(page.locator("h1")).toHaveText("Regras e decisões");
	await page.goForward();
	await page.reload();
	await expect(page.locator("h1")).toHaveText("Button");
	checks.push("Mobile menu, focus, history and deep-link reload");
	const button = page.getByTestId("button-demo").getByRole("button");
	await button.focus();
	await page.keyboard.press("Enter");
	await page.keyboard.press("Space");
	await expect(page.getByRole("status")).toContainText("2 vez(es)");
	const focus = await button.evaluate((el) => ({
		visible: el.matches(":focus-visible"),
		outline: getComputedStyle(el).outlineStyle,
		shadow: getComputedStyle(el).boxShadow,
	}));
	assert.ok(
		focus.visible && (focus.outline !== "none" || focus.shadow !== "none"),
		"Visible keyboard focus via outline or ring",
	);
	await page.getByLabel("Desabilitado", { exact: true }).check();
	await expect(button).toBeDisabled();
	await page.getByLabel("Desabilitado", { exact: true }).uncheck();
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
		await button.hover();
		await audit(`button-${variant}`);
	}
	for (const size of ["default", "sm", "md", "lg", "icon"]) {
		await page.getByLabel("Tamanho", { exact: true }).selectOption(size);
		assert.ok((await button.boundingBox()).height >= 44);
	}
	await expect(button).toHaveAccessibleName("Pedir retorno — demonstração");
	const duration = await button.evaluate(
		(el) => getComputedStyle(el).transitionDuration,
	);
	assert.ok(duration.split(",").every((value) => parseFloat(value) < 0.01));
	checks.push(
		"Real Button: keyboard, focus, disabled, all variants, sizes, accessible icon and reduced motion",
	);
	await page.goto(`${ORIGIN}/foundations`);
	const primary = await page.evaluate(() =>
		getComputedStyle(document.documentElement)
			.getPropertyValue("--primary")
			.trim(),
	);
	await expect(
		page.getByRole("row").filter({ hasText: "--chama-ui-action-background" }),
	).toContainText(primary);
	await page.goto(`${ORIGIN}/missing-page`);
	await expect(page.locator("h1")).toHaveText("Página não encontrada");
	await page.getByRole("link", { name: "Voltar ao Product Case" }).click();
	await expect(page.locator("h1")).toContainText("Um pedido de retorno");
	await page.reload();
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("link", { name: "Pular para conteúdo" }),
	).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page.locator("main")).toBeFocused();
	checks.push("Computed token, not-found recovery and skip link");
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
				checkedAt: new Date().toISOString(),
				checks,
				errors,
			},
			null,
			2,
		),
	);
	await browser.close();
}
console.log(`PASS ${checks.length} Foundation checks; no console errors`);
