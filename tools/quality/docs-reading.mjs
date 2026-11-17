import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { LegacyPresentationRoutes } from "../../apps/docs/src/content/legacy-presentation.ts";
import {
	Groups,
	Navigation,
	ReadingOrder,
} from "../../apps/docs/src/navigation.ts";

const origin = process.env.CHAMA_CENTRAL_ORIGIN ?? "http://127.0.0.1:4670";
const output =
	process.env.CHAMA_CENTRAL_OUTPUT ?? "output/central-consolidation/local";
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
	geometry: [],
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
async function geometry(name) {
	const r = await page.evaluate(() => {
		const a =
			document.querySelector("[data-central-home]") ??
			document.querySelector(".docs-page") ??
			document.querySelector("main article");
		const b = a.getBoundingClientRect(),
			footer = document.querySelector(".docs-footer").getBoundingClientRect();
		return {
			overflow: document.documentElement.scrollWidth > innerWidth + 1,
			left: b.left,
			right: b.right,
			width: b.width,
			footerLeft: footer.left,
			footerRight: footer.right,
		};
	});
	assert.equal(r.overflow, false, `${name} overflow`);
	assert.ok(Math.abs(r.left - r.footerLeft) <= 1, `${name} left`);
	assert.ok(Math.abs(r.right - r.footerRight) <= 1, `${name} right`);
	report.geometry.push({ name, ...r });
}
const chapters = [
	"/product/overview",
	"/product/journey",
	"/product/decisions",
	"/brand",
	"/engineering/process",
	"/engineering/architecture",
	"/product/delivery",
];
try {
	await visit();
	await expect(page.locator("h1")).toHaveText("Precisou? Chama.");
	await expect(
		page.getByRole("link", { name: "Apresentar o case", exact: true }),
	).toHaveCount(0);
	const nav = page.getByRole("navigation", {
		name: "Documentação",
		exact: true,
	});
	assert.deepEqual(
		await nav
			.locator(":scope > .docs-nav-group > button > span:first-child")
			.allTextContents(),
		Groups,
	);
	assert.equal(
		new Set(Navigation.map((i) => i.path)).size,
		Navigation.length,
		"unique menu paths",
	);
	const closed = await nav
		.locator("button[aria-controls]")
		.evaluateAll((buttons) =>
			buttons.every(
				(button) => button.getAttribute("aria-expanded") === "false",
			),
		);
	assert.equal(closed, true, "all groups and sections start closed");
	async function openBranch(entry) {
		const group = nav.getByRole("button", { name: entry.group, exact: true });
		if ((await group.getAttribute("aria-expanded")) !== "true")
			await group.click();
		if (entry.section) {
			const section = nav.getByRole("button", {
				name: entry.section,
				exact: true,
			});
			if ((await section.getAttribute("aria-expanded")) !== "true")
				await section.click();
		}
	}
	await openBranch({ group: "Produto" });
	await expect(
		nav.getByRole("button", { name: "Entrega", exact: true }),
	).toHaveCount(0);
	const productGroup = nav.locator(".docs-nav-group").filter({
		has: page.getByRole("button", { name: "Produto", exact: true }),
	});
	for (const label of [
		"Versão atual",
		"Critérios e rastreabilidade",
		"Backlog e evoluções",
	])
		await expect(
			productGroup.getByRole("link", { name: label, exact: true }),
		).toBeVisible();
	await expect(productGroup.locator('a[href^="/patterns/"]')).toHaveCount(0);
	const experienceGroup = nav.locator(".docs-nav-group").filter({
		has: page.getByRole("button", { name: "Experiência de uso", exact: true }),
	});
	await expect(experienceGroup.locator('a[href^="/patterns/"]')).toHaveCount(6);
	await expect(nav.locator('[data-nav-section="Processos"]')).toHaveCount(1);
	if (!process.env.CHAMA_CENTRAL_INTERACTION_ONLY) {
		for (const width of [320, 390, 768, 1024, 1440, 1920]) {
			await page.setViewportSize({ width, height: 1100 });
			await visit();
			await geometry(`home/${width}`);
			await expect(page.locator(".app-card")).toHaveCount(3);
			for (const image of await page.locator(".app-card img").all())
				await expect
					.poll(() => image.evaluate((e) => e.complete && e.naturalWidth > 0))
					.toBe(true);
		}
		for (const theme of ["light", "dark"]) {
			await page.evaluate(
				(t) => localStorage.setItem("chama-docs-theme", t),
				theme,
			);
			const width = theme === "light" ? 1440 : 390;
			await page.setViewportSize({ width, height: 1100 });
			for (const path of ["/", ...chapters]) {
				await visit(path);
				await expect(page.locator("html")).toHaveAttribute(
					"data-chama-theme",
					theme,
				);
				await geometry(`${path}/${theme}`);
				await audit(`${path}/${theme}`);
				if (path !== "/")
					await expect(
						page.getByRole("region", { name: "O essencial deste capítulo" }),
					).toBeVisible();
				if (
					path === "/" ||
					path === "/product/overview" ||
					path === "/product/decisions" ||
					path === "/product/journey"
				)
					await page.screenshot({
						path: `${output}/${path === "/" ? "home" : path.split("/").at(-1)}-${theme}.png`,
						fullPage: true,
					});
			}
		}
		report.checks.push(
			"home: six widths, three app cards, seven chapter summaries, both themes, layout and accessibility",
		);
		await page.setViewportSize({ width: 1440, height: 1100 });
		for (const entry of Navigation.filter((i) => i.path !== "/")) {
			await visit(entry.path);
			assert.equal(
				await nav
					.locator("button[aria-controls]")
					.evaluateAll((buttons) =>
						buttons.every(
							(button) => button.getAttribute("aria-expanded") === "false",
						),
					),
				true,
				entry.path + " starts closed",
			);
			await openBranch(entry);
			await expect(nav.locator('[aria-current="page"]')).toHaveAttribute(
				"href",
				entry.path,
			);
			await expect(page.locator(".docs-breadcrumbs")).toContainText(
				entry.group,
			);
			if (entry.section)
				await expect(page.locator(".docs-breadcrumbs")).toContainText(
					entry.section,
				);
			const menuGroup = nav.locator(".docs-nav-group").filter({
				has: page.getByRole("button", { name: entry.group, exact: false }),
			});
			await expect(menuGroup.locator("button").first()).toHaveAttribute(
				"aria-expanded",
				"true",
			);
			if (entry.section)
				assert.equal(
					await nav
						.locator("[data-nav-section]")
						.filter({ has: page.locator(`a[href="${entry.path}"]`) })
						.locator("button")
						.first()
						.getAttribute("aria-expanded"),
					"true",
				);
			const position = ReadingOrder.findIndex((i) => i.path === entry.path);
			if (position >= 0) {
				const links = page.locator(".docs-pagination a");
				if (position > 0)
					await expect(links.first()).toHaveAttribute(
						"href",
						ReadingOrder[position - 1].path,
					);
				if (ReadingOrder[position + 1])
					await expect(links.last()).toHaveAttribute(
						"href",
						ReadingOrder[position + 1].path,
					);
			}
		}
		report.checks.push(
			`all ${Navigation.length - 1} menu destinations: title, active branch, nested menu, breadcrumb and reading order`,
		);
	}
	await page.setViewportSize({ width: 1440, height: 1100 });
	await visit("/");
	await nav.getByRole("button", { name: "Design", exact: false }).click();
	await nav.getByRole("button", { name: "Componentes", exact: true }).focus();
	await page.keyboard.press("Enter");
	await expect(
		nav.getByRole("link", { name: "Button", exact: true }),
	).toBeVisible();
	await nav.getByRole("link", { name: "Button", exact: true }).click();
	await expect(page).toHaveURL(`${origin}/components/button`);
	await expect(page.locator("main")).toBeFocused();
	await page.goBack();
	await expect(page.locator("h1")).toHaveText("Precisou? Chama.");
	await page.goForward();
	await expect(page).toHaveURL(`${origin}/components/button`);
	await page.reload();
	await expect(
		nav.getByRole("button", { name: "Design", exact: true }),
	).toHaveAttribute("aria-expanded", "false");
	await openBranch({ group: "Design", section: "Componentes" });
	await expect(
		nav.getByRole("link", { name: "Button", exact: true }),
	).toBeVisible();
	await page.setViewportSize({ width: 390, height: 1000 });
	await visit("/components/button");
	const toggle = page.getByRole("button", { name: "Menu", exact: true });
	await toggle.click();
	await openBranch({ group: "Design", section: "Componentes" });
	await expect(
		nav.getByRole("link", { name: "Button", exact: true }),
	).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(toggle).toBeFocused();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await toggle.click();
	await openBranch({ group: "Produto" });
	await expect(
		nav.getByRole("button", { name: "Produto", exact: true }),
	).toHaveAttribute("aria-expanded", "true");
	await nav.getByRole("link", { name: "Versão atual", exact: true }).click();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(page.locator("main")).toBeFocused();
	report.checks.push(
		"nested menus by keyboard; mobile Menu/Escape/focus; history/forward/reload",
	);
	for (const { path, to } of LegacyPresentationRoutes) {
		await visit(path);
		await expect(page).toHaveURL(origin + (to === "/" ? "/" : to));
		await expect(page.locator(".presentation")).toHaveCount(0);
	}
	report.checks.push(
		"seven legacy presentation URLs redirect to the corresponding Central chapters",
	);
	await visit("/product/decisions");
	await expect(page.locator(".docs-section").first()).toHaveAttribute(
		"id",
		"escolhas",
	);
	await visit("/product/overview");
	await expect(page.locator("main")).not.toContainText(
		"ainda sem instalação implementada",
	);
	await visit("/product/journey");
	await page
		.getByText("Passo a passo da demonstração", { exact: true })
		.click();
	await expect(page.locator("#experimentar details ol li")).toHaveCount(4);
	await audit("journey/walkthrough-expanded");
	await visit("/apresentacao/inexistente");
	await expect(page.locator("h1")).toHaveText("Página não encontrada");
	report.checks.push(
		"decisions precede conventions; PWA statement corrected; walkthrough absorbed; unknown URL handled",
	);
	await visit("/product/backlog/chat-com-ia");
	await expect(page.locator("[data-concept-screen]")).toHaveAttribute(
		"data-concept-screen",
		"B10",
	);
	await expect(page.locator(".docs-breadcrumbs")).toContainText("Produto");
	await toggle.click();
	await openBranch({ group: "Produto" });
	await expect(
		nav.getByRole("link", { name: "Backlog e evoluções", exact: true }),
	).toHaveAttribute("aria-current", "page");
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
		geometry: report.geometry.length,
		errors: report.errors,
	}),
);
