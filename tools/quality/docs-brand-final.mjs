import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
const origin = process.env.CHAMA_DOCS_ORIGIN ?? "http://127.0.0.1:4808";
const output = process.env.CHAMA_BRAND_OUTPUT ?? "output/brand-final";
const routes = [
	"/brand",
	"/brand/identidade",
	"/brand/expressao",
	"/brand/aplicacoes",
	"/brand/arquivos",
	"/brand/evolucao",
	"/brand/movimento",
];
const report = {
	origin,
	checkedAt: new Date().toISOString(),
	checks: [],
	errors: [],
	audits: [],
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(origin).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
const context = await browser.newContext({
	reducedMotion: "reduce",
	locale: "pt-BR",
});
const page = await context.newPage();
page.on("pageerror", (e) => report.errors.push(e.message));
page.on("response", (r) => {
	if (r.status() >= 400) report.errors.push(`${r.status()} ${r.url()}`);
});
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
async function responseDetails(url) {
	return page.evaluate(async (target) => {
		const response = await fetch(target);
		const bytes = await response.arrayBuffer();
		const digest = await crypto.subtle.digest("SHA-256", bytes);
		return {
			status: response.status,
			contentType: response.headers.get("content-type"),
			bytes: bytes.byteLength,
			sha256: [...new Uint8Array(digest)]
				.map((value) => value.toString(16).padStart(2, "0"))
				.join(""),
		};
	}, url);
}
async function visit(route) {
	await page.goto(origin + route);
	await page.locator("main h1").waitFor();
	await page.locator("img").evaluateAll((images) =>
		images.forEach((img) => {
			img.loading = "eager";
		}),
	);
	await page.evaluate(async () => {
		await document.fonts.ready;
		await Promise.all([...document.images].map((img) => img.decode()));
	});
}
try {
	for (const theme of ["light", "dark"]) {
		await visit("/brand");
		await page.evaluate((value) => {
			localStorage.setItem("chama-docs-theme", value);
			document.documentElement.dataset.docsTheme = value;
			document.documentElement.dataset.chamaTheme = value;
		}, theme);
		for (const width of (process.env.CHAMA_BRAND_WIDTHS ?? "1440,390,320")
			.split(",")
			.map(Number)) {
			await page.setViewportSize({ width, height: 1000 });
			for (const route of routes) {
				await visit(route);
				assert.equal(
					await page.evaluate(
						() => document.documentElement.scrollWidth > innerWidth,
					),
					false,
					`${theme} ${width} ${route}: overflow`,
				);
				assert.equal(await page.locator("main h1").count(), 1);
				const audit = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
					.analyze();
				report.audits.push({
					theme,
					width,
					route,
					violations: audit.violations.map((v) => ({
						id: v.id,
						nodes: v.nodes.map((n) => n.target),
					})),
				});
				assert.equal(
					audit.violations.length,
					0,
					JSON.stringify(report.audits.at(-1)),
				);
				if (route !== "/brand/movimento") {
					const targets = await page
						.locator('nav[aria-label="Neste capítulo de marca"] a')
						.evaluateAll((links) => links.map((a) => a.hash.slice(1)));
					for (const id of targets)
						assert.equal(
							await page.locator(`[id="${id}"]`).count(),
							1,
							`${route} #${id}`,
						);
				}
				if (width === 1440)
					assert.equal(
						await page.locator('#nav-Marca a[href^="/brand"]').count(),
						6,
					);
				if (
					width !== 320 &&
					["/brand", "/brand/identidade", "/brand/evolucao"].includes(route)
				)
					await page.screenshot({
						path: `${output}/${theme}-${width}-${route.split("/").at(-1)}.png`,
						fullPage: true,
					});
				report.checks.push(`${theme} ${width} ${route}`);
			}
		}
	}
	const redirects = [
		["/brand/logotipo#assinaturas", "/brand/identidade#logotipo"],
		["/brand/logotipo#protecao", "/brand/identidade#protecao"],
		["/brand/cores#paleta", "/brand/identidade#cores"],
		["/brand/tipografia#fontes", "/brand/identidade#tipografia"],
		["/brand/grafismos#sistema", "/brand/expressao#grafismos"],
		["/brand/grafismos#uso", "/brand/expressao#uso"],
	];
	for (const [old, target] of redirects) {
		await visit(old);
		assert.equal(
			new URL(page.url()).pathname + new URL(page.url()).hash,
			target,
		);
		report.checks.push(`redirect ${old}`);
	}
	await visit("/brand/identidade");
	await page
		.getByRole("navigation", { name: "Neste capítulo de marca" })
		.getByRole("link", { name: "Cores", exact: true })
		.focus();
	await page.keyboard.press("Enter");
	await page.waitForTimeout(100);
	assert.equal(new URL(page.url()).hash, "#cores");
	assert.ok(
		await page
			.locator("#cores")
			.evaluate((el) => Math.abs(el.getBoundingClientRect().top) < 250),
		"keyboard index scrolls to section",
	);
	report.checks.push("keyboard chapter index");
	const expected = hash(
		await readFile("docs/brand/releases/chama-brand-kit-v2-1-2.zip"),
	);
	for (const route of routes.slice(0, -1)) {
		await visit(route);
		const links = await page
			.locator("main a[download]")
			.evaluateAll((nodes) => nodes.map((a) => a.href));
		for (const url of [...new Set(links)]) {
			const response = await responseDetails(url);
			assert.equal(response.status, 200, url);
			assert.ok(
				!response.contentType?.includes("text/html") || url.endsWith(".html"),
				url,
			);
			if (url.endsWith(".zip")) assert.equal(response.sha256, expected, url);
		}
	}
	for (const file of ["chama-brand-kit-v2-1-1.zip", "chama-brand-kit.zip"]) {
		const response = await responseDetails(`${origin}/kit/${file}`);
		assert.equal(response.status, 200);
		assert.equal(response.sha256, expected);
		report.checks.push(`download alias ${file}`);
	}
	assert.deepEqual(report.errors, []);
	report.kitSha256 = expected;
	report.passed = true;
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify(report, null, 2) + "\n",
	);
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
