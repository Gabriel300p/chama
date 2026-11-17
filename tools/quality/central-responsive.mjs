import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { ComponentEntries } from "../../apps/docs/src/component-registry.ts";
import { Navigation } from "../../apps/docs/src/navigation.ts";
import {
	BacklogRoutes,
	BACKLOG_PATH,
} from "../../apps/docs/src/content/backlog-routes.ts";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4684";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/central-text/responsive";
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
	errors: [],
	checks: [],
	overflows: [],
	text: [],
	readability: [],
	passed: false,
};
page.on("pageerror", (e) => report.errors.push(e.message));
try {
	for (const width of [320, 390, 768, 1024, 1440]) {
		await page.setViewportSize({ width, height: 1000 });
		for (const path of [
			...Navigation.map((p) => p.path),
			...BacklogRoutes.map((r) => `${BACKLOG_PATH}/${r.slug}`),
		]) {
			await page.goto(origin + path);
			await page.locator("main h1").waitFor();
			if (
				ComponentEntries.some(
					(entry) => entry.path === path && entry.view === "LibraryPage",
				)
			)
				await page
					.locator("[data-component-demo]")
					.waitFor({ state: "visible" });
			await page.evaluate(() => document.fonts.ready);
			const result = await page.evaluate(() => {
				const overflow = document.documentElement.scrollWidth > innerWidth + 1;
				const offenders = overflow
					? [...document.querySelectorAll("main *")]
							.filter((e) => {
								const r = e.getBoundingClientRect();
								if (
									r.width === 0 ||
									(r.right <= innerWidth + 1 && r.left >= -1)
								)
									return false;
								for (
									let p = e.parentElement;
									p && p !== document.body;
									p = p.parentElement
								)
									if (
										["auto", "scroll", "hidden", "clip"].includes(
											getComputedStyle(p).overflowX,
										)
									)
										return false;
								return true;
							})
							.slice(0, 8)
							.map((e) => ({
								tag: e.tagName,
								class: e.className?.baseVal ?? e.className,
								text: e.textContent.slice(0, 100),
								width: e.getBoundingClientRect().width,
							}))
					: [];
				const text = document.querySelector("main").innerText;
				const summaries = [
					...document.querySelectorAll("#essencial ol > li"),
				].map((e) => e.getBoundingClientRect().width);
				const choices = [
					...document.querySelectorAll(
						'section[aria-labelledby="decisoes-title"] article',
					),
				].map((e) => e.getBoundingClientRect().width);
				return {
					overflow,
					documentWidth: document.documentElement.scrollWidth,
					offenders,
					summaries,
					choices,
					portfolio: [...text.matchAll(/.{0,55}portf[oó]lio.{0,55}/gi)].map(
						(m) => m[0],
					),
				};
			});
			report.checks.push({ path, width, overflow: result.overflow });
			for (const column of result.summaries)
				assert.ok(
					column >= 160,
					`${path} at ${width}: summary column is too narrow (${column})`,
				);
			for (const column of result.choices)
				assert.ok(
					column >= 200,
					`${path} at ${width}: choice card is too narrow (${column})`,
				);
			if (result.summaries.length || result.choices.length)
				report.readability.push({
					path,
					width,
					summaries: result.summaries,
					choices: result.choices,
				});
			if (result.overflow) {
				report.overflows.push({ path, width, ...result });
				await page.screenshot({
					path: `${output}/${path.replaceAll("/", "_")}-${width}.png`,
				});
			}
			if (width === 1440 && result.portfolio.length)
				report.text.push({ path, matches: result.portfolio });
		}
		console.log(
			JSON.stringify({
				width,
				checked: report.checks.length,
				overflows: report.overflows.length,
			}),
		);
	}
	assert.deepEqual(report.errors, [], "No browser exceptions");
	assert.deepEqual(
		report.overflows,
		[],
		"All chapters fit the viewport; tables and code scroll locally",
	);
	report.passed = true;
} finally {
	await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
	await browser.close();
}
console.log(
	JSON.stringify({
		checks: report.checks.length,
		errors: report.errors,
		overflows: report.overflows.map(({ path, width, offenders }) => ({
			path,
			width,
			offenders,
		})),
		text: report.text,
	}),
);
