import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { Navigation } from "../../apps/docs/src/navigation.ts";
import { ComponentEntries } from "../../apps/docs/src/component-registry.ts";
import {
	BACKLOG_PATH,
	BacklogRoutes,
} from "../../apps/docs/src/content/backlog-routes.ts";
const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4686";
const output = process.env.CHAMA_QA_OUTPUT ?? "output/central-colors/browser";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1100 },
	reducedMotion: "reduce",
});
const page = await context.newPage();
const report = {
	origin,
	at: new Date().toISOString(),
	checks: [],
	audits: [],
	errors: [],
	orange: [],
	passed: false,
	exceptions: [
		"Canonical artwork and color swatches document brand colors",
		"The noninteractive future-theme concept has a labeled illustrative action",
	],
};
page.on("pageerror", (e) => report.errors.push(e.message));
async function visit(path) {
	await page.goto(origin + path);
	await page.locator("main h1").waitFor();
	if (ComponentEntries.some((e) => e.path === path && e.view === "LibraryPage"))
		await page.locator("[data-component-demo]").waitFor({ state: "visible" });
	await page.evaluate(() => document.fonts.ready);
	if (path === "/components/metric-card")
		await page
			.getByLabel("Tom do indicador", { exact: true })
			.selectOption("accent");
}
async function inspect(path, theme, width) {
	const check = await page.evaluate(() => {
		const canvas = document.createElement("canvas"),
			ctx = canvas.getContext("2d");
		canvas.width = canvas.height = 1;
		function rgb(value) {
			ctx.clearRect(0, 0, 1, 1);
			ctx.fillStyle = value;
			ctx.fillRect(0, 0, 1, 1);
			return [...ctx.getImageData(0, 0, 1, 1).data].join(",");
		}
		const root = getComputedStyle(document.documentElement);
		const orange = new Set(
			["--chama-ui-link", "--chama-ui-action-background"].map((v) =>
				rgb(root.getPropertyValue(v)),
			),
		);
		const findings = [];
		for (const e of document.querySelectorAll("main *,#docs-navigation *")) {
			if (
				!e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) ||
				e.getBoundingClientRect().width === 0
			)
				continue;
			if (
				e.closest(
					"a,button,summary,[role=button],[role=option],[role=checkbox],[role=switch],[data-concept-action],[data-logo-animation]",
				)
			)
				continue;
			if (e.matches(".theme-token-swatch,.bg-identity-orange")) continue;
			const style = getComputedStyle(e);
			for (const property of ["color", "backgroundColor", "fill", "stroke"]) {
				const value = style[property];
				if (!value || value === "none") continue;
				if (!orange.has(rgb(value))) continue;
				if (
					property === "color" &&
					![...e.childNodes].some(
						(n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim(),
					)
				)
					continue;
				findings.push({
					tag: e.tagName,
					class: e.getAttribute("class"),
					property,
					value,
					text: e.textContent.trim().slice(0, 80),
				});
			}
		}
		return {
			overflow: document.documentElement.scrollWidth > innerWidth + 1,
			findings,
			editorial: root.getPropertyValue("--central-editorial").trim(),
			surface: root.getPropertyValue("--central-editorial-surface").trim(),
			background: root.getPropertyValue("--chama-ui-background").trim(),
		};
	});
	report.checks.push({ path, theme, width, ...check });
	if (check.findings.length)
		report.orange.push({ path, theme, width, findings: check.findings });
	assert.equal(check.overflow, false, `${path}/${theme}/${width} overflow`);
}
try {
	const paths = [
		...Navigation.map((e) => e.path),
		...BacklogRoutes.map((e) => `${BACKLOG_PATH}/${e.slug}`),
	];
	for (const theme of ["light", "dark"]) {
		await visit("/");
		await page.evaluate(
			(t) => localStorage.setItem("chama-docs-theme", t),
			theme,
		);
		for (const path of process.env.CHAMA_COLOR_SAMPLE_ONLY ? [] : paths) {
			await visit(path);
			await inspect(path, theme, 1440);
		}
		for (const width of [390, 1440]) {
			await page.setViewportSize({ width, height: 1100 });
			for (const path of [
				"/",
				"/product/overview",
				"/engineering/central",
				"/product/backlog",
				"/product/backlog/chat-com-ia",
				"/foundations/colors",
				"/components/metric-card",
			]) {
				await visit(path);
				await inspect(path, theme, width);
				const result = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
					.analyze();
				const violations = result.violations.map((v) => ({
					id: v.id,
					nodes: v.nodes.map((n) => ({
						target: n.target,
						summary: n.failureSummary,
					})),
				}));
				report.audits.push({ path, theme, width, violations });
				if (["/", "/engineering/central", "/product/backlog"].includes(path))
					await page.screenshot({
						path: `${output}/${path === "/" ? "home" : path.split("/").at(-1)}-${theme}-${width}.png`,
					});
			}
		}
		await page.setViewportSize({ width: 1440, height: 1100 });
	}
	assert.deepEqual(report.errors, []);
	assert.deepEqual(report.orange, [], "Orange outside actions");
	assert.ok(
		report.audits.every((a) => a.violations.length === 0),
		"Accessibility audit violations",
	);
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
		orange: report.orange,
		violations: report.audits.filter((a) => a.violations.length),
		errors: report.errors,
	}),
);
