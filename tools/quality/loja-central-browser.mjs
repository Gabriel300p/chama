import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:51953";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/loja-central-qa";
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
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	locale: "pt-BR",
	reducedMotion: "reduce",
});
const page = await context.newPage();
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("response", (response) => {
	if (response.status() >= 400)
		report.errors.push(`${response.status()} ${response.url()}`);
});
try {
	await page.goto(`${origin}/engineering/loja`);
	await expect(page.locator("h1")).toHaveText(
		"Um pedido. O retorno mais perto.",
	);
	await expect(page).toHaveTitle("Loja: código e qualidade · Chama");
	await expect(page.locator(".document-code")).toHaveCount(9);
	await expect(
		page.locator('a[href="https://chama-loja.vercel.app/"]'),
	).toHaveAttribute("target", "_blank");
	const sections = await page
		.locator("article > section")
		.evaluateAll((nodes) => nodes.map((node) => node.id));
	assert.equal(new Set(sections).size, sections.length);
	for (const href of await page
		.locator(".docs-toc a")
		.evaluateAll((nodes) => nodes.map((node) => node.hash.slice(1))))
		assert(sections.includes(href));
	for (const link of await page.locator("article a[download]").all()) {
		const response = await context.request.get(
			new URL(await link.getAttribute("href"), origin).href,
		);
		assert.equal(response.status(), 200);
		const filename = await link.getAttribute("download");
		const source = {
			"loja-avaliacao.md": "docs/architecture/loja-finalizacao.md",
			"loja-verificacoes.json":
				"docs/evidence/chama-loja-card-flow/final-review/verification.json",
			"loja-performance.json":
				"docs/evidence/chama-loja-card-flow/final-review/benchmark.json",
			"loja-publicacao.json":
				"docs/evidence/chama-loja-card-flow/final-review/public-readback.json",
		}[filename];
		assert(source, `Unknown download ${filename}`);
		assert.deepEqual(await response.body(), await readFile(source));
	}
	report.checks.push(
		"Rota direta, título, nove exemplos, índice e quatro downloads idênticos à fonte",
	);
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
			for (const image of await page.locator("article img").all()) {
				await image.scrollIntoViewIfNeeded();
				await expect(image).toHaveJSProperty("complete", true);
				assert(await image.evaluate((node) => node.naturalWidth > 0));
			}
			assert(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
				`Overflow ${theme}/${width}`,
			);
			await page.evaluate(() => scrollTo(0, 0));
			await page.screenshot({ path: `${output}/${theme}-${width}.png` });
			const { violations } = await new AxeBuilder({ page })
				.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
				.analyze();
			report.audits.push({
				theme,
				width,
				violations: violations.map((v) => ({
					id: v.id,
					targets: v.nodes.map((n) => n.target),
				})),
			});
			assert.equal(violations.length, 0, JSON.stringify(report.audits.at(-1)));
			report.checks.push(
				`Imagens, contraste e ausência de overflow: ${theme}/${width}`,
			);
		}
	}
	await page.setViewportSize({ width: 390, height: 844 });
	await page.evaluate(() => scrollTo(0, 0));
	await page.getByRole("button", { name: "Menu", exact: true }).click();
	const link = page.locator('#docs-navigation a[href="/engineering/loja"]');
	await expect(link).toHaveAttribute("aria-current", "page");
	await link.focus();
	await page.keyboard.press("Enter");
	await expect(
		page.getByRole("button", { name: "Menu", exact: true }),
	).toHaveAttribute("aria-expanded", "false");
	await page.goto(`${origin}/product/delivery`);
	await page.locator('article a[href="/engineering/loja"]').click();
	await expect(page.locator("h1")).toHaveText(
		"Um pedido. O retorno mais perto.",
	);
	await page.reload();
	await expect(page.locator("h1")).toHaveText(
		"Um pedido. O retorno mais perto.",
	);
	report.checks.push(
		"Menu móvel por teclado, link da Versão atual e recarga da rota",
	);
	for (const [path, heading] of [
		["/engineering/admin", "Uma operação. Recortes confiáveis."],
		["/engineering/entregador", "Uma conversa. Um estado confiável."],
	]) {
		await page.goto(origin + path);
		await expect(page.locator("h1")).toHaveText(heading);
	}
	report.checks.push("Capítulos de Admin e Entregador preservados");
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	await browser.close();
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
}
console.log(
	JSON.stringify({
		passed: report.passed,
		checks: report.checks.length,
		audits: report.audits.length,
		errors: report.errors.length,
	}),
);
