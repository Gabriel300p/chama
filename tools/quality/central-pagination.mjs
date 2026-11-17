import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4684";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/central-text/pagination";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();
const report = {
	origin,
	at: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	passed: false,
};
page.on("pageerror", (error) => report.errors.push(error.message));
async function fits(name) {
	const geometry = await page.evaluate(() => {
		const demo = document.querySelector(
			'[data-component-demo="data-pagination"]',
		);
		const frame = demo.getBoundingClientRect();
		return {
			overflow: document.documentElement.scrollWidth > innerWidth + 1,
			controls: [...demo.querySelectorAll('nav[aria-label="Paginação"] button')]
				.filter((e) => e.getBoundingClientRect().width > 0)
				.map((e) => {
					const r = e.getBoundingClientRect();
					return {
						name: e.getAttribute("aria-label") ?? e.textContent,
						inside: r.left >= frame.left - 1 && r.right <= frame.right + 1,
						width: r.width,
						height: r.height,
					};
				}),
		};
	});
	assert.equal(geometry.overflow, false, name);
	assert.ok(
		geometry.controls.every((c) => c.inside && c.width >= 44 && c.height >= 44),
		name,
	);
	report.checks.push({ name, ...geometry });
}
try {
	for (const theme of ["light", "dark"]) {
		await page.goto(origin);
		await page.evaluate(
			(t) => localStorage.setItem("chama-docs-theme", t),
			theme,
		);
		for (const width of [320, 390, 640, 760, 761, 768, 1024, 1440]) {
			await page.setViewportSize({ width, height: 1100 });
			await page.goto(`${origin}/components/data-pagination`);
			await expect(
				page.locator('[data-component-demo="data-pagination"]'),
			).toBeVisible();
			await page.evaluate(() => document.fonts.ready);
			const nav = page.getByRole("navigation", {
				name: "Paginação",
				exact: true,
			});
			for (let current = 1; current <= 4; current++) {
				await expect(nav.locator('[aria-current="page"]')).toHaveText(
					String(current),
				);
				await fits(`${theme}/${width}/page-${current}`);
				if (current < 4) {
					await nav
						.getByRole("button", { name: "Próxima página", exact: true })
						.focus();
					await page.keyboard.press("Enter");
				}
			}
			await expect(
				nav.getByRole("button", { name: "Próxima página", exact: true }),
			).toBeDisabled();
			await nav.getByRole("combobox", { name: "Exemplos por página" }).click();
			await page.getByRole("option", { name: "25", exact: true }).click();
			await expect(nav.locator('[aria-current="page"]')).toHaveText("1");
			await fits(`${theme}/${width}/size-25`);
			await page
				.getByRole("checkbox", { name: "Sem registros na paginação" })
				.check();
			await expect(
				nav.getByRole("button", { name: "Próxima página", exact: true }),
			).toBeDisabled();
			await expect(
				nav.getByRole("button", { name: "Página anterior", exact: true }),
			).toBeDisabled();
			await fits(`${theme}/${width}/empty`);
			if (width === 768) {
				await page
					.getByRole("checkbox", { name: "Sem registros na paginação" })
					.uncheck();
				await page
					.locator('[data-component-demo="data-pagination"]')
					.screenshot({ path: `${output}/pagination-${theme}-768.png` });
				const result = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
					.analyze();
				const violations = result.violations.map((v) => ({
					id: v.id,
					targets: v.nodes.map((n) => n.target),
				}));
				report.audits.push({ name: `${theme}/768`, violations });
				assert.deepEqual(violations, []);
			}
		}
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
