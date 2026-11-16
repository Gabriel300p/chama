import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const publicFronts = JSON.parse(
	await readFile(
		new URL("../../packages/config/public-fronts.json", import.meta.url),
		"utf8",
	),
);
const origin = process.env.CHAMA_DOCS_ORIGIN ?? "http://127.0.0.1:4423";
const output =
	process.env.CHAMA_HOME_OUTPUT ?? "output/playwright/chama-home-3d";
const report = {
	origin,
	observedAt: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	passed: false,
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
	locale: "pt-BR",
	reducedMotion: "reduce",
});
const page = await context.newPage();
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("console", (message) => {
	if (message.type() === "error") report.errors.push(message.text());
});
page.on("response", (response) => {
	if (response.status() >= 400)
		report.errors.push(`${response.status()} ${response.url()}`);
});
async function audit(name) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	const violations = result.violations.map((violation) => ({
		id: violation.id,
		nodes: violation.nodes.map((node) => ({
			target: node.target,
			summary: node.failureSummary,
		})),
	}));
	report.audits.push({ name, violations });
	assert.deepEqual(violations, [], name);
}
try {
	for (const theme of ["light", "dark"]) {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await page.goto(origin);
		await expect(page.locator("main h1")).toHaveText("O bairro chama.");
		await expect(page.locator(".case-hero-tagline")).toHaveText(
			"A conversa começa.",
		);
		await expect(
			page.locator("main").getByRole("link", { name: "Apresentar o case" }),
		).toHaveCount(0);
		await page.getByRole("button", { name: "Marca", exact: true }).click();
		await expect(
			page.getByRole("link", {
				name: "Ver landing da marca (abre em nova aba)",
				exact: true,
			}),
		).toHaveAttribute("target", "_blank");
		const brandLink = page.getByRole("link", {
			name: "Landing da marca (abre em nova aba)",
			exact: true,
		});
		await expect(brandLink).toHaveAttribute("target", "_blank");
		await expect(brandLink).toHaveAttribute("rel", "noreferrer");
		assert.equal(
			await brandLink.evaluate(
				(link) =>
					link.parentElement.id === "nav-Marca" &&
					link.parentElement.lastElementChild === link,
			),
			true,
		);
		assert.deepEqual(
			await brandLink.evaluate((link) => ({
				background: getComputedStyle(link).backgroundColor,
				border: getComputedStyle(link).borderTopWidth,
			})),
			{ background: "rgba(0, 0, 0, 0)", border: "0px" },
		);
		const expectedBrand =
			process.env.CHAMA_PUBLIC_DEMO === "true"
				? publicFronts.marca
				: /^(localhost|127\.0\.0\.1)$/.test(new URL(origin).hostname)
					? `http://${new URL(origin).hostname}:4324`
					: "https://pure-pandora.tail323ebb.ts.net:18443/";
		await expect(brandLink).toHaveAttribute("href", expectedBrand);
		await expect(
			page.getByRole("link", {
				name: "Ver landing da marca (abre em nova aba)",
				exact: true,
			}),
		).toHaveAttribute("href", expectedBrand);
		await page.evaluate(
			(value) => localStorage.setItem("chama-docs-theme", value),
			theme,
		);
		for (const width of [1440, 1024, 768, 390, 320]) {
			await page.setViewportSize({ width, height: 1000 });
			await page.goto(origin);
			await expect(page.locator("main h1")).toHaveCount(1);
			await expect(page.locator("html")).toHaveAttribute(
				"data-chama-theme",
				theme,
			);
			await page.evaluate(async () => {
				await document.fonts.ready;
				await Promise.all([...document.images].map((image) => image.decode()));
			});
			assert.equal(
				await page.locator("main h1").evaluate((heading) => {
					const range = document.createRange();
					range.selectNodeContents(heading);
					return range.getClientRects().length;
				}),
				1,
				"The complete headline stays on one line",
			);
			assert.equal(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
				true,
			);
			const typography = await page.locator(".case-hero h1").evaluate((el) => {
				const style = getComputedStyle(el);
				return {
					weight: style.fontWeight,
					lineRatio: parseFloat(style.lineHeight) / parseFloat(style.fontSize),
				};
			});
			assert.equal(typography.weight, "500");
			assert.ok(
				Math.abs(typography.lineRatio - 0.99) < 0.001,
				JSON.stringify(typography),
			);
			await expect(page.locator(".app-card h2")).toHaveText([
				"Loja",
				"Entregador",
				"Operação",
			]);
			await expect(
				page.locator(".app-card-action > span:first-child"),
			).toHaveText([
				"Abrir painel da loja",
				"Abrir app do entregador",
				"Abrir painel de operação",
			]);
			await expect(page.locator(".app-card-platform")).toHaveCount(0);
			await expect(page.locator(".docs-nav-note")).toHaveCount(0);
			await expect(page.locator(".app-card-copy p")).toHaveText([
				"Do balcão à rua, peça um retorno e acompanhe a conversa.",
				"A loja chamou. Veja o contexto e faça a conversa acontecer.",
				"Acompanhe cada chamado, do primeiro contato à conversa confirmada.",
			]);
			const heroActions = await page
				.locator(".case-hero-actions")
				.evaluate((actions) => {
					const style = getComputedStyle(actions);
					const intro = actions.parentElement;
					return {
						insideIntro: intro.classList.contains("case-hero-intro"),
						paragraphGap:
							actions.getBoundingClientRect().top -
							intro.querySelector("p").getBoundingClientRect().bottom,
						columnGap: style.columnGap,
						rowGap: style.rowGap,
						align: style.justifyContent,
					};
				});
			assert.equal(heroActions.insideIntro, true);
			assert.ok(Math.abs(heroActions.paragraphGap - 24) < 1);
			assert.equal(heroActions.columnGap, "28px");
			assert.equal(heroActions.rowGap, "16px");
			assert.equal(heroActions.align, width < 900 ? "flex-start" : "flex-end");
			for (const action of await page.locator(".app-card-action").all()) {
				const appearance = await action.evaluate((element) => {
					const style = getComputedStyle(element);
					return { border: style.borderWidth, shadow: style.boxShadow };
				});
				assert.equal(appearance.border, "0px");
				assert.ok(!appearance.shadow.includes("inset"));
			}
			assert.equal(
				await page.locator("main .demo-links").count(),
				0,
				"App links are consolidated in the cards",
			);
			assert.equal(
				await page.locator("main .product-shots").count(),
				0,
				"Home contains illustrations instead of screenshots",
			);
			const cards = await page.locator(".app-card").evaluateAll((elements) =>
				elements.map((element) => {
					const rect = element.getBoundingClientRect();
					const image = element.querySelector("img");
					const frame = element
						.querySelector(".app-card-art")
						.getBoundingClientRect();
					const imageRect = image.getBoundingClientRect();
					return {
						x: rect.x,
						y: rect.y,
						width: rect.width,
						height: rect.height,
						href: element.href,
						target: element.target,
						rel: element.rel,
						fit: getComputedStyle(image).objectFit,
						naturalWidth: image.naturalWidth,
						inside:
							imageRect.top >= frame.top - 1 &&
							imageRect.bottom <= frame.bottom + 1,
					};
				}),
			);
			assert.equal(cards.length, 3);
			assert.ok(
				cards.every(
					(card) =>
						card.target === "_blank" &&
						card.rel.includes("noreferrer") &&
						card.fit === "contain" &&
						card.naturalWidth === 1254 &&
						card.inside,
				),
				JSON.stringify(cards),
			);
			assert.ok(
				Math.max(...cards.map((card) => card.width)) -
					Math.min(...cards.map((card) => card.width)) <
					2,
			);
			if (width >= 1024)
				assert.ok(
					cards.every((card) => Math.abs(card.y - cards[0].y) < 1),
					"Three equal cards in one row",
				);
			else
				assert.ok(
					cards[0].y < cards[1].y && cards[1].y < cards[2].y,
					"All cards remain visible in a vertical sequence",
				);
			const local = /^(localhost|127\.0\.0\.1)$/.test(new URL(origin).hostname);
			if (process.env.CHAMA_PUBLIC_DEMO === "true") {
				assert.deepEqual(
					cards.map((card) => new URL(card.href).origin),
					[publicFronts.loja, publicFronts.entregador, publicFronts.admin],
				);
			} else
				assert.deepEqual(
					cards.map((card) => new URL(card.href).port),
					local ? ["4320", "4321", "4322"] : ["17443", "21443", "20443"],
				);
			await audit(`${theme}-${width}-home`);
			await page.screenshot({
				path: `${output}/${theme}-${width}.png`,
				fullPage: true,
			});
			report.checks.push({ theme, width, cards, heroActions });
			console.log(`PASS ${theme} ${width}`);
		}
	}
	await page.mouse.move(1, 1);
	const baseGlow = await page
		.locator(".app-card-action")
		.first()
		.evaluate((element) => getComputedStyle(element).boxShadow);
	await page.locator(".app-card").first().focus();
	const focusGlow = await page
		.locator(".app-card-action")
		.first()
		.evaluate((element) => getComputedStyle(element).boxShadow);
	assert.notEqual(baseGlow, "none");
	assert.notEqual(
		baseGlow,
		focusGlow,
		"Keyboard focus strengthens the subtle glow",
	);
	await page.keyboard.press("Tab");
	await expect(page.locator(".app-card").nth(1)).toBeFocused();
	assert.ok(
		await page
			.locator(".app-card")
			.nth(1)
			.evaluate(
				(element) => parseFloat(getComputedStyle(element).outlineWidth) >= 2,
			),
	);
	await page.keyboard.press("Tab");
	await expect(page.locator(".app-card").nth(2)).toBeFocused();
	await page.getByRole("link", { name: "Ver roteiro de demonstração" }).click();
	await expect(page).toHaveURL(`${origin}/apresentacao/solucao`);
	await expect(page.locator(".product-shots img")).toHaveCount(3);
	assert.equal(
		await page.locator(".app-cards").count(),
		0,
		"Presentation retains its real screenshots",
	);
	await audit("presentation-keeps-real-screenshots");
	report.checks.push(
		"Card keyboard order and visible focus; single demo entry; presentation retains its three screenshots",
	);
	if (process.env.CHAMA_VERIFY_BRAND === "true") {
		for (const width of [1440, 390]) {
			await page.setViewportSize({ width, height: 1000 });
			await page.goto(origin);
			const popupPromise = page.waitForEvent("popup");
			await page
				.getByRole("link", {
					name: "Ver landing da marca (abre em nova aba)",
					exact: true,
				})
				.click();
			const landing = await popupPromise;
			try {
				await landing.setViewportSize({ width, height: 1000 });
				assert.equal(await landing.evaluate(() => innerWidth), width);
				await expect(landing.locator("h1")).toHaveText("O bairro chama.", {
					useInnerText: true,
				});
				const fontDetails = (element) => {
					const style = getComputedStyle(element);
					return {
						weight: style.fontWeight,
						variation: style.fontVariationSettings,
						opticalSizing: style.fontOpticalSizing,
						tracking: Number(
							(
								parseFloat(style.letterSpacing) / parseFloat(style.fontSize)
							).toFixed(3),
						),
						lineHeight: Number(
							(
								parseFloat(style.lineHeight) / parseFloat(style.fontSize)
							).toFixed(3),
						),
					};
				};
				await landing.evaluate(() => document.fonts.ready);
				const typography = {
					heading: await page.locator(".case-hero h1").evaluate(fontDetails),
					lead: await page.locator(".case-hero-tagline").evaluate(fontDetails),
				};
				assert.deepEqual(
					typography.heading,
					await landing.locator(".hero h1").evaluate(fontDetails),
				);
				assert.deepEqual(
					typography.lead,
					await landing.locator(".hero-lead").evaluate(fontDetails),
				);
				report.checks.push({ typographyMatchesLanding: width, ...typography });
				const images = [];
				for (const image of await landing.locator("img").all()) {
					if (!(await image.isVisible())) continue;
					await image.scrollIntoViewIfNeeded();
					await expect
						.poll(() =>
							image.evaluate(
								(element) => element.complete && element.naturalWidth > 0,
							),
						)
						.toBe(true);
					images.push(
						await image.evaluate((element) => ({
							url: element.currentSrc,
							width: element.naturalWidth,
						})),
					);
				}
				await landing.evaluate(async () => {
					await document.fonts.ready;
					window.scrollTo(0, 0);
				});
				assert.ok(
					images.length > 10 && images.every((image) => image.width > 0),
				);
				assert.equal(
					await landing.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
					true,
				);
				await landing.screenshot({ path: `${output}/landing-${width}.png` });
				report.checks.push({
					brandNavigation: width,
					destination: landing.url(),
					images,
				});
			} finally {
				await landing.close();
			}
		}
		await page.goto(`${origin}/brand`);
		await expect(
			page.getByRole("link", { name: "Ver a landing da marca" }),
		).toBeVisible();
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
		audits: report.audits.length,
		errors: report.errors,
	}),
);
