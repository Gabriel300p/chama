import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:51954";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/showcases-qa";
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
page.on("pageerror", (e) => report.errors.push(e.message));
page.on("response", (r) => {
	if (r.status() >= 400) report.errors.push(`${r.status()} ${r.url()}`);
});
const downloads = {
	"loja-avaliacao.md": "docs/architecture/loja-finalizacao.md",
	"loja-verificacoes.json":
		"docs/evidence/chama-loja-card-flow/final-review/verification.json",
	"loja-performance.json":
		"docs/evidence/chama-loja-card-flow/final-review/benchmark.json",
	"loja-publicacao.json":
		"docs/evidence/chama-loja-card-flow/final-review/public-readback.json",
	"admin-avaliacao.md": "docs/architecture/admin-finalizacao.md",
	"admin-verificacoes.json":
		"docs/evidence/admin-finalization/verification.json",
	"entregador-avaliacao.md": "docs/architecture/entregador-finalizacao.md",
	"entregador-verificacoes.json":
		"docs/evidence/courier-finalization/checks.json",
	"entregador-performance.json":
		"docs/evidence/courier-finalization/performance/comparison.json",
	"entregador-recuperacao.json":
		"docs/evidence/courier-finalization/recovery/public/report.json",
	"entregador-publicacao.json":
		"docs/evidence/courier-finalization/publication.json",
};
try {
	for (const [app, title, images, codes] of [
		["loja", "Um pedido. O retorno mais perto.", 3, 2],
		["admin", "Uma operação. Recortes confiáveis.", 3, 2],
		["entregador", "Uma conversa. Um estado confiável.", 4, 2],
	]) {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await page.goto(`${origin}/engineering/${app}`);
		await expect(page.locator("h1")).toHaveText(title);
		await expect(page.locator(".document-code")).toHaveCount(codes);
		await expect(page.locator("article img")).toHaveCount(images);
		await expect(page.locator("#roteiro ol li")).toHaveCount(4);
		const text = await page.locator("article").innerText();
		assert(
			!/dpl_|sourceDirty|fingerprint|RequestPhase|chunk acima|VPS\/Funnel/.test(
				text,
			),
			"Operational report leaked into editorial content",
		);
		const sections = await page
			.locator("article > section")
			.evaluateAll((nodes) => nodes.map((node) => node.id));
		assert.equal(new Set(sections).size, sections.length);
		for (const id of await page
			.locator(".docs-toc a")
			.evaluateAll((nodes) => nodes.map((node) => node.hash.slice(1))))
			assert(sections.includes(id));
		for (const link of await page.locator("article a[download]").all()) {
			const filename = await link.getAttribute("download");
			assert(downloads[filename], filename);
			const response = await context.request.get(
				new URL(await link.getAttribute("href"), origin).href,
			);
			assert.equal(response.status(), 200);
			assert.deepEqual(
				await response.body(),
				await readFile(downloads[filename]),
			);
		}
		for (const theme of ["light", "dark"]) {
			const toggle = page.getByRole("switch", {
				name: "Tema escuro",
				exact: true,
			});
			if (
				(await toggle.getAttribute("aria-checked")) !== String(theme === "dark")
			)
				await toggle.click();
			await page.evaluate(() => document.fonts.ready);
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
					`${app} ${theme} ${width}`,
				);
				await page.evaluate(() => scrollTo(0, 0));
				await page.screenshot({
					path: `${output}/${app}-${theme}-${width}.png`,
				});
				const { violations } = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
					.analyze();
				report.audits.push({
					app,
					theme,
					width,
					violations: violations.map((v) => ({
						id: v.id,
						targets: v.nodes.map((n) => n.target),
					})),
				});
				assert.equal(
					violations.length,
					0,
					JSON.stringify(report.audits.at(-1)),
				);
			}
		}
		await page.evaluate(() => scrollTo(0, 0));
		await page.getByRole("button", { name: "Menu", exact: true }).click();
		const current = page.locator(
			`#docs-navigation a[href="/engineering/${app}"]`,
		);
		await expect(current).toHaveAttribute("aria-current", "page");
		await current.focus();
		await page.keyboard.press("Enter");
		await expect(
			page.getByRole("button", { name: "Menu", exact: true }),
		).toHaveAttribute("aria-expanded", "false");
		await page.reload();
		await expect(page.locator("h1")).toHaveText(title);
		report.checks.push({
			app,
			downloads: await page.locator("article a[download]").count(),
			editorial: true,
			keyboard: true,
			reload: true,
		});
	}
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
		pages: report.checks.length,
		audits: report.audits.length,
		errors: report.errors.length,
	}),
);
