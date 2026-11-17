import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = process.env.CHAMA_DOCS_ORIGIN ?? "http://127.0.0.1:4676";
const output = process.env.CHAMA_POLISH_OUTPUT ?? "output/central-polish/local";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1100 },
	reducedMotion: "reduce",
	locale: "pt-BR",
});
const page = await context.newPage();
const report = {
	origin,
	at: new Date().toISOString(),
	checks: [],
	audits: [],
	frames: [],
	errors: [],
	passed: false,
};
page.on("pageerror", (e) => report.errors.push(e.message));
page.on("response", (r) => {
	if (r.status() >= 400 && new URL(r.url()).origin === origin)
		report.errors.push(`${r.status()} ${r.url()}`);
});
async function visit(path = "/") {
	await page.goto(origin + path);
	await expect(page.locator("main h1")).toHaveCount(1);
	await page.evaluate(() => document.fonts.ready);
}
async function audit(name) {
	const r = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	const violations = r.violations.map((v) => ({
		id: v.id,
		nodes: v.nodes.map((n) => ({
			target: n.target,
			failure: n.failureSummary,
		})),
	}));
	report.audits.push({ name, violations });
	assert.deepEqual(violations, [], name);
}
async function menu() {
	if (await page.getByRole("button", { name: "Menu", exact: true }).isVisible())
		await page.getByRole("button", { name: "Menu", exact: true }).click();
	return page.getByRole("navigation", { name: "Documentação", exact: true });
}
async function disclosureFrames(button) {
	const id = await button.getAttribute("aria-controls");
	const frames = page.evaluate(async (id) => {
		const element = document.getElementById(id);
		const rows = [];
		const start = performance.now();
		while (performance.now() - start < 400) {
			rows.push({
				ms: performance.now() - start,
				height: element.getBoundingClientRect().height,
				opacity: Number(getComputedStyle(element).opacity),
			});
			await new Promise(requestAnimationFrame);
		}
		return rows;
	}, id);
	await button.click();
	return await frames;
}
try {
	await visit();
	for (const theme of ["light", "dark"]) {
		await page.evaluate(
			(t) => localStorage.setItem("chama-docs-theme", t),
			theme,
		);
		for (const width of [320, 390, 768, 1024, 1440, 1920]) {
			await page.setViewportSize({ width, height: 1100 });
			await visit();
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth + 1,
				),
				false,
			);
			const cardImages = page.locator(".app-card img");
			await expect(cardImages).toHaveCount(6);
			await expect
				.poll(() =>
					cardImages.evaluateAll((items) =>
						items.every((img) => img.complete && img.naturalWidth > 0),
					),
				)
				.toBe(true);
			const cards = await page.locator(".app-card").evaluateAll((items) =>
				items.map((e) => ({
					radius: getComputedStyle(e).borderRadius,
					shadow: getComputedStyle(e).boxShadow,
					footerShadow: getComputedStyle(e.querySelector(".app-card-action"))
						.boxShadow,
					img: e.querySelector("img")?.complete,
				})),
			);
			assert.equal(cards.length, 3);
			for (const card of cards) {
				assert.equal(card.radius, "16px");
				assert.equal(card.shadow, "none");
				assert.equal(card.footerShadow, "none");
				assert.equal(card.img, true);
			}
			const nav = await menu();
			await expect(
				nav.getByRole("link", {
					name: "Landing da marca (abre em nova aba)",
					exact: true,
				}),
			).toBeVisible();
			await expect(
				nav.getByRole("button", { name: "Design", exact: true }),
			).toHaveAttribute("aria-expanded", "false");
			await expect(
				nav.getByRole("button", { name: "Experiência de uso", exact: true }),
			).toHaveAttribute("aria-expanded", "false");
			await nav
				.getByRole("button", { name: "Experiência de uso", exact: true })
				.click();
			for (const name of [
				"Solicitar contato",
				"Retornar e confirmar",
				"Acompanhar na operação",
				"Apoio e ciência",
				"Disponibilidade da loja",
				"Estados e transições",
			])
				await expect(
					nav.getByRole("link", { name, exact: true }),
				).toBeVisible();
			assert.equal(
				await nav
					.locator("a")
					.evaluateAll((items) => items.every((e) => !e.querySelector("svg"))),
				true,
			);
			assert.equal(
				await nav
					.getByRole("button")
					.evaluateAll((items) =>
						items.every((e) => !!e.querySelector('svg[aria-hidden="true"]')),
					),
				true,
			);
			await expect(
				nav.locator(":scope > footer:last-child").getByRole("link", {
					name: "Landing da marca (abre em nova aba)",
					exact: true,
				}),
			).toBeVisible();
			if (width === 1440 || width === 390) {
				await audit(`home/menu/${theme}/${width}`);
				await page.screenshot({
					path: `${output}/home-menu-${theme}-${width}.png`,
				});
				if (width === 390)
					await page.getByRole("button", { name: "Menu", exact: true }).click();
				await page.screenshot({
					path: `${output}/home-${theme}-${width}.png`,
					fullPage: true,
				});
			}
			if (theme === "dark") {
				const palette = await page.evaluate(() => ({
					body: getComputedStyle(document.body).backgroundColor,
					background: getComputedStyle(document.documentElement)
						.getPropertyValue("--background")
						.trim(),
					surface: getComputedStyle(document.querySelector(".app-card"))
						.backgroundColor,
				}));
				assert.equal(palette.background, "#101112");
				assert.equal(palette.surface, "rgb(23, 25, 27)");
			}
			await visit("/product/overview");
			const photo = page.locator("[data-problem-layout] img");
			await photo.scrollIntoViewIfNeeded();
			await expect
				.poll(() =>
					photo.evaluate((img) => img.complete && img.naturalWidth > 0),
				)
				.toBe(true);
			const geometry = await photo.evaluate((img) => {
				const rect = img.getBoundingClientRect();
				const text = img
					.closest("[data-problem-layout]")
					.lastElementChild.getBoundingClientRect();
				return {
					w: rect.width,
					h: rect.height,
					natural: img.naturalWidth / img.naturalHeight,
					ratio: rect.width / rect.height,
					textLeft: text.left,
					imageRight: rect.right,
					textTop: text.top,
					imageBottom: rect.bottom,
				};
			});
			assert.ok(geometry.h > geometry.w, "portrait");
			assert.ok(
				Math.abs(geometry.ratio - geometry.natural) < 0.005,
				`no cropping: ${JSON.stringify(geometry)}`,
			);
			if (width >= 1024)
				assert.ok(
					geometry.textLeft > geometry.imageRight,
					"text beside portrait",
				);
			else
				assert.ok(
					geometry.textTop >= geometry.imageBottom,
					"stacked on mobile",
				);
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth > innerWidth + 1,
				),
				false,
			);
			if (width === 1440 || width === 390) {
				await audit(`portrait/${theme}/${width}`);
				await page
					.locator("#problema")
					.screenshot({ path: `${output}/portrait-${theme}-${width}.png` });
			}
			report.checks.push({ theme, width, cards, portrait: geometry });
		}
	}
	await page.setViewportSize({ width: 1440, height: 1100 });
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await visit();
	const nav = page.getByRole("navigation", {
		name: "Documentação",
		exact: true,
	});
	const patterns = nav.getByRole("button", {
		name: "Experiência de uso",
		exact: true,
	});
	await expect(patterns).toHaveAttribute("aria-expanded", "false");
	await patterns.click();
	const closing = await disclosureFrames(patterns);
	assert.ok(closing.some((f) => f.height > 0) && closing.at(-1).height < 1);
	assert.ok(
		closing.some((f) => f.opacity > 0 && f.opacity < 1),
		"closing animated",
	);
	const opening = await disclosureFrames(patterns);
	assert.ok(
		opening.at(-1).height > 100 &&
			opening.some((f) => f.height > 0 && f.height < opening.at(-1).height - 5),
		"opening animated",
	);
	report.frames.push(
		{ name: "pattern close", frames: closing },
		{ name: "pattern open", frames: opening },
	);
	await patterns.focus();
	await page.keyboard.press("Enter");
	await expect(patterns).toHaveAttribute("aria-expanded", "false");
	await page.keyboard.press("Tab");
	await expect(
		nav.getByRole("button", { name: "Design", exact: true }),
	).toBeFocused();
	await page.emulateMedia({ reducedMotion: "reduce" });
	await patterns.click();
	await expect(patterns).toHaveAttribute("aria-expanded", "true");
	await patterns.click();
	const panel = page.locator('[id="nav-experience"]');
	await expect(panel).toHaveAttribute("inert", "");
	await expect
		.poll(() => panel.evaluate((e) => e.getBoundingClientRect().height))
		.toBeLessThan(1);
	const card = page.locator(".app-card").first();
	await card.hover();
	assert.equal(
		await card.evaluate(
			(e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m42,
		),
		0,
	);
	await audit("reduced live / closed inert pattern");
	report.checks.push(
		"Framer expansion frames, keyboard Enter/Tab, inert collapse, live reduced motion, no reduced hover translation",
	);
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
