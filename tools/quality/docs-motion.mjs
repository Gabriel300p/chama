import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = process.env.CHAMA_DOCS_ORIGIN ?? "http://127.0.0.1:4698";
const output =
	process.env.CHAMA_MOTION_OUTPUT ??
	"output/playwright/chama-central-motion/motion";
await mkdir(output, { recursive: true });
const report = {
	origin,
	observedAt: new Date().toISOString(),
	scenarios: [],
	errors: [],
	passed: false,
};
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(origin).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
try {
	for (const reducedMotion of ["no-preference", "reduce"]) {
		const context = await browser.newContext({
			reducedMotion,
			viewport: { width: 1440, height: 1000 },
			locale: "pt-BR",
			recordVideo: {
				dir: `${output}/video`,
				size: { width: 1440, height: 1000 },
			},
		});
		const page = await context.newPage();
		page.on("pageerror", (error) => report.errors.push(error.message));
		await page.goto(origin);
		await expect(page.locator("main h1")).toHaveText("O bairro chama.");
		await page.evaluate(() => document.fonts.ready);
		await page.waitForTimeout(250);
		const card = page.locator(".app-card").first();
		await card.hover();
		await page.waitForTimeout(200);
		const hover = await card.evaluate((el) => {
			const style = getComputedStyle(el);
			const matrix = new DOMMatrixReadOnly(style.transform);
			return { y: matrix.m42, scale: matrix.a };
		});
		assert.ok(Math.abs(hover.y - (reducedMotion === "reduce" ? 0 : -2)) < 0.1);
		await page.mouse.down();
		await page.waitForTimeout(200);
		const pressScale = await card.evaluate(
			(el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a,
		);
		assert.ok(
			Math.abs(pressScale - (reducedMotion === "reduce" ? 1 : 0.99)) < 0.002,
		);
		await page.mouse.move(1, 1);
		await page.mouse.up();
		await page.evaluate(() => {
			window.centralHeader = document.querySelector(".docs-topbar");
			window.centralSidebar = document.querySelector(".docs-nav");
		});
		const [frames] = await Promise.all([
			page.evaluate(async () => {
				const frames = [];
				const start = performance.now();
				let routeStart;
				while (performance.now() - start < 3000) {
					const el = document.querySelector(".docs-page-motion");
					const style = getComputedStyle(el);
					if (el.dataset.route === "/product/overview")
						routeStart ??= performance.now();
					if (routeStart !== undefined && performance.now() - routeStart > 400)
						break;
					frames.push({
						ms: performance.now() - start,
						route: el.dataset.route,
						opacity: Number(style.opacity),
						y: new DOMMatrixReadOnly(style.transform).m42,
						headings: document.querySelectorAll("main h1").length,
					});
					await new Promise(requestAnimationFrame);
				}
				return frames;
			}),
			page
				.getByRole("link", { name: "Explorar documentação", exact: true })
				.click(),
		]);
		await expect(page).toHaveURL(`${origin}/product/overview`);
		await expect(page.locator("main h1")).toHaveCount(1);
		const routeFrames = frames.filter((f) => f.route === "/product/overview");
		assert.ok(routeFrames.length > 2);
		assert.ok(routeFrames.every((f) => f.headings === 1));
		if (reducedMotion === "reduce") {
			assert.ok(routeFrames.every((f) => f.y === 0 && f.opacity === 1));
		} else {
			assert.ok(
				routeFrames.some((f) => f.y > 0.1 && f.opacity < 0.99),
				"Observe the transition in progress",
			);
			assert.ok(
				routeFrames.at(-1).y < 0.01 && routeFrames.at(-1).opacity === 1,
				JSON.stringify(routeFrames.at(-1)),
			);
		}
		assert.equal(
			await page.evaluate(
				() =>
					window.centralHeader === document.querySelector(".docs-topbar") &&
					window.centralSidebar === document.querySelector(".docs-nav"),
			),
			true,
		);
		await expect(page.locator("#content")).toBeFocused();
		await page.evaluate(() => {
			window.centralContent = document.querySelector(".docs-page-motion");
			history.pushState(
				history.state,
				"",
				`${location.pathname}?review=1#content`,
			);
			dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
		});
		await expect(page).toHaveURL(`${origin}/product/overview?review=1#content`);
		assert.equal(
			await page.evaluate(
				() =>
					window.centralContent === document.querySelector(".docs-page-motion"),
			),
			true,
			"Query/hash changes do not remount the page transition",
		);
		await page
			.getByRole("link", { name: "Jornada do contato", exact: true })
			.click();
		await page.getByRole("link", { name: "Decisões", exact: true }).click();
		await expect(page).toHaveURL(`${origin}/product/decisions`);
		await expect(page.locator("main h1")).toHaveCount(1);
		await page.goBack();
		await expect(page).toHaveURL(`${origin}/product/journey`);
		await page.goForward();
		await expect(page).toHaveURL(`${origin}/product/decisions`);
		await page.reload();
		await expect(page.locator("main h1")).toHaveCount(1);
		await page
			.getByRole("link", { name: "Apresentar o case", exact: true })
			.click();
		await expect(page.locator(".presentation-heading h1")).toBeFocused();
		await page.evaluate(() => {
			window.presentationHeader = document.querySelector(
				".presentation-topbar",
			);
		});
		for (const slug of [
			"decisoes",
			"solucao",
			"marca",
			"construcao",
			"evidencias",
		]) {
			const link = page.locator(
				`.presentation-chapters a[href='/apresentacao/${slug}']`,
			);
			await link.click();
			await expect(page.locator(".presentation-heading h1")).toBeFocused();
			await expect(page.locator("main h1")).toHaveCount(1);
			assert.equal(
				await page.evaluate(
					() =>
						window.presentationHeader ===
						document.querySelector(".presentation-topbar"),
				),
				true,
			);
		}
		await page.goto(`${origin}/examples/app-home-header`);
		await expect(page.locator(".docs-page-motion")).toHaveCount(0);
		report.scenarios.push({
			reducedMotion,
			hover,
			pressScale,
			frames,
			historyAndFocus: true,
			presentationSteps: 6,
			video: await page.video().path(),
		});
		await context.close();
	}
	assert.deepEqual(report.errors, []);
	report.passed = true;
	console.log(
		"PASS motion: normal/reduced, hover/press, routes, stable shell, query/hash, focus/history/reload, presentation, isolated examples",
	);
} finally {
	await browser.close();
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
}
