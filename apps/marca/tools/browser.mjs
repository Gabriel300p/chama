import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const origin = process.env.CHAMA_MARCA_ORIGIN ?? "http://localhost:4424/";
const output =
	process.env.CHAMA_MARCA_OUTPUT ?? "output/playwright/chama-marca-react";
const errors = [];
const report = { origin, viewports: [], errors };
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
});
const context = await browser.newContext({
	locale: "pt-BR",
	reducedMotion: "reduce",
});
const page = await context.newPage();
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
	if (m.type() === "error") errors.push(m.text());
});
page.on("requestfailed", (r) =>
	errors.push(`${r.url()}: ${r.failure()?.errorText}`),
);
page.on("response", (r) => {
	if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
});
async function decode(target) {
	await target.locator("img").evaluateAll((images) =>
		images.forEach((image) => {
			image.loading = "eager";
		}),
	);
	await target.evaluate(async () => {
		await document.fonts.ready;
		await Promise.all([...document.images].map((image) => image.decode()));
	});
}
async function geometry(target) {
	return target
		.locator(
			"main > section, .device-mockup [data-screen-slot], device-mockup [data-screen-slot]",
		)
		.evaluateAll((nodes) =>
			nodes.map((el) => {
				const { x, y, width, height } = el.getBoundingClientRect();
				return { x, y, width, height };
			}),
		);
}
try {
	await page.goto(origin, { waitUntil: "networkidle" });
	await decode(page);
	assert.equal(
		await page.locator("#root > main").count(),
		1,
		"React mounts the actual page",
	);
	assert.equal(await page.locator("iframe, device-mockup").count(), 0);
	assert.match(
		await page.locator(".hero-photo img").getAttribute("src"),
		/hero-bairro-v21.webp$/,
	);
	assert.match(
		await page.locator(".attitude img").first().getAttribute("src"),
		/loja-editorial-v21.webp$/,
	);
	assert.equal(await page.locator(".applications figure").count(), 8);
	assert.equal(
		await page.locator(".device-mockup [data-screen-slot]").count(),
		2,
	);
	report.fonts = await page.evaluate(() => ({
		bricolage: document.fonts.check("500 40px Bricolage"),
		manrope: document.fonts.check("400 16px Manrope"),
		loaded: [...document.fonts]
			.filter((f) => f.status === "loaded")
			.map((f) => f.family),
	}));
	assert.ok(report.fonts.bricolage && report.fonts.manrope);
	assert.ok(
		report.fonts.loaded.includes("Bricolage") &&
			report.fonts.loaded.includes("Manrope"),
	);
	const reference = process.env.CHAMA_BRAND_REFERENCE
		? await context.newPage()
		: null;
	if (reference) {
		await reference.goto(process.env.CHAMA_BRAND_REFERENCE);
		await decode(reference);
	}
	for (const width of [1440, 1024, 768, 390, 320]) {
		await page.setViewportSize({ width, height: 1000 });
		await page.evaluate(() => scrollTo(0, 0));
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth > innerWidth,
		);
		assert.equal(overflow, false, `Horizontal overflow at ${width}`);
		const check = { width, overflow };
		if (reference) {
			await reference.setViewportSize({ width, height: 1000 });
			const actual = await geometry(page);
			const expected = await geometry(reference);
			assert.equal(actual.length, expected.length);
			const delta = Math.max(
				...actual.flatMap((rect, i) =>
					Object.keys(rect).map((key) =>
						Math.abs(rect[key] - expected[i][key]),
					),
				),
			);
			check.referenceMaxDeltaPx = delta;
			assert.ok(
				delta < 2,
				`Approved layout diverged by ${delta}px at ${width}`,
			);
		}
		if (width === 1440 || width === 390) {
			await page.screenshot({ path: `${output}/${width}.png`, fullPage: true });
			await page
				.locator(".hero")
				.screenshot({ path: `${output}/hero-${width}.png` });
			const axe = await new AxeBuilder({ page })
				.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
				.analyze();
			await writeFile(
				`${output}/axe-${width}.json`,
				JSON.stringify(axe.violations, null, 2),
			);
			assert.equal(
				axe.violations.length,
				0,
				JSON.stringify(
					axe.violations.map((v) => ({
						id: v.id,
						nodes: v.nodes.map((n) => n.target),
					})),
				),
			);
		}
		report.viewports.push(check);
	}
	await reference?.close();
	await page.setViewportSize({ width: 1440, height: 1000 });
	const primary = page.getByRole("button", { name: "Experimentar ação" });
	await primary.click();
	assert.match(
		await page.getByRole("status").textContent(),
		/Exemplo acionado/,
	);
	const disclosure = page.getByRole("button", { name: "Ver contexto" });
	for (const expanded of [true, false]) {
		await disclosure.click();
		assert.equal(
			await disclosure.getAttribute("aria-expanded"),
			String(expanded),
		);
		assert.equal(
			await page.locator("[data-demo-details]").isVisible(),
			expanded,
		);
	}
	await page.keyboard.press("Tab");
	await primary.focus();
	assert.equal(
		await primary.evaluate((el) => getComputedStyle(el).outlineWidth),
		"2px",
	);
	await page.keyboard.press("Enter");
	await page.getByLabel("Telefone com DDD").fill("(11) 99999-0000");
	assert.equal(
		await page.getByLabel("Telefone com DDD").inputValue(),
		"(11) 99999-0000",
	);
	assert.ok(
		await page.getByRole("button", { name: "Indisponível" }).isDisabled(),
	);
	await page.getByRole("link", { name: "Baixar kit", exact: true }).click();
	assert.equal(new URL(page.url()).hash, "#kit");
	const [download] = await Promise.all([
		page.waitForEvent("download"),
		page.getByRole("link", { name: "Baixar brand kit" }).click(),
	]);
	const downloaded = await readFile(await download.path());
	const canonical = await readFile("docs/brand/releases/chama-brand-kit-v2-1-2.zip");
	assert.equal(sha(downloaded), sha(canonical));
	report.zip = { bytes: downloaded.length, sha256: sha(downloaded) };
	const localLinks = await page
		.locator("a[href]")
		.evaluateAll((links) => [
			...new Set(
				links
					.map((a) => a.href)
					.filter(
						(href) => href.startsWith(location.origin) && !new URL(href).hash,
					),
			),
		]);
	for (const href of localLinks) {
		const response = await context.request.get(href);
		assert.equal(response.status(), 200, href);
		assert.ok((await response.body()).length > 0);
		if (!href.endsWith(".html"))
			assert.ok(
				!response.headers()["content-type"].includes("text/html"),
				`SPA fallback hides missing file: ${href}`,
			);
	}
	report.downloadLinks = localLinks.length;
	const guide = await context.newPage();
	await guide.goto(new URL("kit/style-guide.html", origin).href, {
		waitUntil: "networkidle",
	});
	await guide.getByRole("button", { name: "Experimentar ação" }).click();
	assert.match(
		await guide.locator("[data-demo-feedback]").textContent(),
		/Exemplo acionado/,
	);
	await guide.close();
	report.interactions = [
		"primary action",
		"context open/close",
		"keyboard focus/activation",
		"phone input",
		"disabled action",
		"anchor navigation",
		"ZIP download",
		"all local links",
		"standalone kit guide",
	];
	assert.deepEqual(errors, []);
	report.passed = true;
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
	await browser.close();
}
console.log(JSON.stringify(report, null, 2));
