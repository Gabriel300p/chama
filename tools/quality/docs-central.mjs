import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { checkF01 } from "./docs-f01-checks.mjs";

const ORIGIN = process.env.CHAMA_DOCS_ORIGIN ?? "http://localhost:4423";
const THEME = process.env.CHAMA_PORTAL_THEME ?? "light";
const PART = process.env.CHAMA_PORTAL_PART ?? "layout";
const OFFSET = Number(process.env.CHAMA_PORTAL_FROM ?? 0);
const COLLECTION = process.env.CHAMA_PORTAL_COLLECTION ?? "journey";
const OUTPUT =
	process.env.CHAMA_PORTAL_OUTPUT ??
	`output/playwright/chama-central-ampliada/${THEME}/${PART}-${PART === "diagrams" ? COLLECTION : OFFSET}`;
const Routes = [
	"/",
	"/product/overview",
	"/product/journey",
	"/product/decisions",
	"/product/delivery",
	"/rules",
	"/brand",
	"/foundations",
	"/components/button",
	"/patterns/contact-request",
	"/patterns/return-and-confirm",
	"/patterns/admin-follow-up",
	"/patterns/operational-support",
	"/patterns/store-availability",
	"/patterns/states",
	"/engineering/architecture",
	"/product/traceability",
	"/components/input",
	"/components/status",
	"/components/feedback",
];
const Collections = {
	journey: { route: "/product/journey", sheets: ["V00", "B01"] },
	return: { route: "/patterns/return-and-confirm", sheets: ["F02.1", "F02.2"] },
	support: { route: "/patterns/operational-support", sheets: ["F03"] },
	admin: { route: "/patterns/admin-follow-up", sheets: ["F04.1", "F04.2"] },
	availability: { route: "/patterns/store-availability", sheets: ["F05"] },
	architecture: {
		route: "/engineering/architecture",
		sheets: ["A01", "A02", "A03"],
	},
	states: { route: "/patterns/states", sheets: ["S01", "S02", "S03"] },
};
assert.ok(
	[
		"layout",
		"diagrams",
		"f01",
		"input",
		"feedback-status",
		"navigation",
		"downloads",
	].includes(PART),
);
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(ORIGIN).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	reducedMotion: "reduce",
	locale: "pt-BR",
});
await context.addInitScript(
	(theme) => localStorage.setItem("chama-docs-theme", theme),
	THEME,
);
const page = await context.newPage();
const errors = [];
const checks = [];
const audits = [];
let passed = false;
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
	if (m.type() === "error") errors.push(m.text());
});
page.on("response", (r) => {
	if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
});
async function visit(route) {
	await page.goto(ORIGIN + route);
	await expect(page.locator("h1")).toHaveCount(1);
	await page.evaluate(() => document.fonts.ready);
}
async function audit(name) {
	const { violations } = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	audits.push({ name, violations });
	assert.equal(
		violations.length,
		0,
		JSON.stringify(
			violations.map((v) => ({
				id: v.id,
				nodes: v.nodes.map((n) => ({
					target: n.target,
					failure: n.failureSummary,
				})),
			})),
		),
	);
}
try {
	if (PART === "layout")
		for (const width of process.env.CHAMA_PORTAL_WIDTH
			? [Number(process.env.CHAMA_PORTAL_WIDTH)]
			: [1440, 390]) {
			await page.setViewportSize({ width, height: 1000 });
			for (const route of Routes.slice(OFFSET, OFFSET + 5)) {
				await visit(route);
				assert.ok(
					await page.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
					`Overflow ${route}/${width}`,
				);
				await audit(`${route}-${width}`);
				if (
					[
						"/product/journey",
						"/engineering/architecture",
						"/product/traceability",
						"/components/input",
						"/components/feedback",
					].includes(route)
				)
					await page.screenshot({
						path: `${OUTPUT}/${route.split("/").at(-1)}-${width}.png`,
						fullPage: true,
					});
				checks.push(`${route}: direct load, layout, Axe ${width}`);
				console.log(`PASS ${route} ${width} ${THEME}`);
			}
		}
	if (PART === "f01") {
		await visit("/patterns/contact-request");
		await checkF01(page, audit, OUTPUT);
		checks.push(
			"F01 complete regression, keyboard, continuity, theme motion, modal/focus, text and layout",
		);
	}
	if (PART === "diagrams") {
		execFileSync("python3", ["tools/docs/convert_diagrams.py", "--check"]);
		const { sheets } = JSON.parse(
			await readFile("apps/docs/src/content/diagrams.generated.json", "utf8"),
		);
		const collection = Collections[COLLECTION];
		assert.ok(collection);
		await visit(collection.route);
		const root = page.locator(".diagram-explorer");
		for (const id of collection.sheets) {
			const sheet = sheets.find((s) => s.id === id);
			await root
				.locator(".f01-sheets button")
				.filter({ hasText: new RegExp(`^${id.replaceAll(".", "\\.")}`) })
				.click();
			await expect(root).toHaveAttribute("data-sheet", id);
			assert.deepEqual(
				await root
					.locator("[data-node]")
					.evaluateAll((nodes) => nodes.map((n) => n.dataset.node).sort()),
				sheet.nodes.map((n) => n.id).sort(),
			);
			for (const node of sheet.nodes) {
				const element = root.locator(`[data-node="${node.id}"]`);
				await expect(element).toHaveAttribute("data-kind", node.kind);
				if (node.label)
					await expect(element.locator(".diagram-cell-text")).toHaveText(
						node.label,
					);
				if (node.interactive) {
					await element.focus();
					await page.keyboard.press("Enter");
					await expect(element).toHaveAttribute("aria-pressed", "true");
					await expect(root.locator(".f01-detail h3")).toHaveText(
						node.label.replaceAll("\n", " "),
					);
				}
			}
			assert.deepEqual(
				await root.locator(".f01-edge").evaluateAll((edges) =>
					edges.map((e) => ({
						id: e.dataset.edge,
						source: e.dataset.source,
						target: e.dataset.target,
						label: e.querySelector("text")?.textContent ?? "",
						dashed:
							e.querySelector("path").getAttribute("stroke-dasharray") !== null,
						arrow: e.querySelector("path").hasAttribute("marker-end"),
					})),
				),
				sheet.edges.map((e) => ({
					id: e.id,
					source: e.source,
					target: e.target,
					label: e.label,
					dashed: e.dashed,
					arrow: e.endArrow,
				})),
			);
			await root.getByRole("button", { name: "100%", exact: true }).click();
			await expect(root.locator("output")).toHaveText("100%");
			const viewport = root.locator(".f01-viewport");
			await page.evaluate(
				() =>
					new Promise((resolve) =>
						requestAnimationFrame(() => requestAnimationFrame(resolve)),
					),
			);
			await viewport.evaluate((el) => el.scrollTo({ left: 0, top: 0 }));
			await viewport.evaluate((el) => el.focus({ preventScroll: true }));
			await expect(viewport).toBeFocused();
			await page.keyboard.press("ArrowRight");
			await expect
				.poll(() => viewport.evaluate((el) => el.scrollLeft))
				.toBeGreaterThan(0);
			await page.keyboard.press("+");
			await expect(root.locator("output")).toHaveText("120%");
			await page.keyboard.press("0");
			await expect
				.poll(() =>
					viewport.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
				)
				.toBe(true);
			const link = root.getByRole("link", {
				name: `Baixar original editável · ${id}`,
			});
			const bytes = await page.evaluate(
				async (url) =>
					Array.from(new Uint8Array(await (await fetch(url)).arrayBuffer())),
				await link.getAttribute("href"),
			);
			assert.equal(
				createHash("sha256").update(Buffer.from(bytes)).digest("hex"),
				sheet.sha256,
			);
			await audit(id);
			await root.screenshot({ path: `${OUTPUT}/${id}.png` });
			checks.push(
				`${id}: source cell/connector/label/style parity; all interactive nodes; keyboard zoom/fit; original download hash`,
			);
			console.log(`PASS ${id} ${THEME}`);
		}
		const opener = root.getByRole("button", { name: "Ampliar diagrama" });
		await opener.click();
		await expect(page.getByRole("dialog")).toBeVisible();
		await audit(`${COLLECTION}-expanded`);
		await page
			.getByRole("dialog")
			.screenshot({ path: `${OUTPUT}/expanded.png` });
		await page.keyboard.press("Escape");
		await expect(opener).toBeFocused();
		await root.locator(".f01-text summary").click();
		for (const id of collection.sheets) {
			const sheet = sheets.find((s) => s.id === id);
			for (const node of sheet.nodes.filter((n) => n.label))
				await expect(
					root
						.locator(`[data-text-node="${node.id}"]`)
						.filter({ hasText: node.label.replaceAll("\n", " ") }),
				).toHaveCount(1);
			for (const note of sheet.annotations)
				await expect(root.locator(".f01-text")).toContainText(note.body);
		}
		if (COLLECTION === "journey") {
			await expect(root.locator(".f01-text table td")).toHaveCount(16);
			await expect(root.locator(".f01-text table th[scope=col]")).toHaveCount(
				5,
			);
		}
		if (COLLECTION === "architecture") {
			await expect(root.locator(".f01-text")).toContainText(
				"SE a confirmação foi registrada com sucesso",
			);
			await expect(root.locator('[data-text-edge="m4"]')).toContainText(
				"Após sucesso",
			);
		}
		checks.push(
			"Expansion/Escape/focus restore; full text with source notes and structural alternatives",
		);
	}
	if (PART === "input") {
		await visit("/components/input");
		const demo = page.getByTestId("input-demo");
		const input = demo.getByRole("textbox");
		for (const variant of ["default", "form", "search", "login", "filled"]) {
			await demo.getByLabel("Variante", { exact: true }).selectOption(variant);
			for (const size of ["sm", "md", "lg", "login"]) {
				await demo.getByLabel("Tamanho", { exact: true }).selectOption(size);
				await expect(input).toHaveAttribute("data-variant", variant);
				await expect(input).toHaveAttribute("data-size", size);
				await audit(`Input-${variant}-${size}`);
			}
		}
		await demo.getByRole("button", { name: "Conferir preenchimento" }).click();
		await expect(input).toHaveAttribute("aria-invalid", "true");
		await expect(input).toBeFocused();
		await input.fill("0");
		await expect(input).not.toHaveAttribute("aria-invalid", "true");
		await demo.getByLabel("Desabilitado").check();
		await expect(input).toBeDisabled();
		await audit("Input-disabled");
		await demo.getByLabel("Desabilitado").uncheck();
		await input.fill("001");
		await page.screenshot({ path: `${OUTPUT}/input.png`, fullPage: true });
		checks.push(
			"20 real Input combinations, required example/focus, zero reference, disabled and accessibility",
		);
	}
	if (PART === "feedback-status") {
		await visit("/components/status");
		const status = page.getByTestId("status-demo");
		for (const [value, label] of [
			["pending", "Aguardando retorno"],
			["attended", "Conversa confirmada"],
		]) {
			await status.getByLabel("Situação demonstrada").selectOption(value);
			await expect(status.locator(".status")).toHaveText(label);
			await audit(`Status-${value}`);
		}
		await visit("/components/feedback");
		const demo = page.getByTestId("feedback-demo");
		for (const state of ["empty", "loading", "error"]) {
			await demo.getByLabel("Estado demonstrado").selectOption(state);
			await audit(`Feedback-${state}`);
			if (state === "loading")
				await expect(demo.locator('[aria-busy="true"]')).toBeVisible();
			if (state === "error")
				await expect(demo.getByRole("alert")).toBeVisible();
		}
		await demo.getByRole("button", { name: "Tentar novamente" }).focus();
		await page.keyboard.press("Enter");
		await expect(demo.locator("output")).toContainText("1 vez(es)");
		await expect(demo.locator('[aria-busy="true"]')).toBeVisible();
		await page.screenshot({ path: `${OUTPUT}/feedback.png`, fullPage: true });
		checks.push(
			"Real Status values, Feedback loading/empty/error/retry, keyboard and announcements",
		);
	}
	if (PART === "downloads") {
		const sources = {
			"/product/journey": [
				"marco-02/pacotes/jornadas.pdf",
				"marco-02/pacotes/jornadas.zip",
			],
			"/patterns/contact-request": [
				"diagramas-v04/f01-solicitar-contato.pdf",
				"diagramas-v04/chama-marco-01.zip",
			],
			"/patterns/return-and-confirm": [
				"marco-02/pacotes/entregador.pdf",
				"marco-02/pacotes/entregador.zip",
			],
			"/patterns/operational-support": [
				"marco-02/pacotes/entregador.pdf",
				"marco-02/pacotes/entregador.zip",
			],
			"/patterns/admin-follow-up": [
				"marco-02/pacotes/operacao.pdf",
				"marco-02/pacotes/operacao.zip",
			],
			"/patterns/store-availability": [
				"marco-02/pacotes/operacao.pdf",
				"marco-02/pacotes/operacao.zip",
			],
			"/engineering/architecture": [
				"marco-02/pacotes/arquitetura.pdf",
				"marco-02/pacotes/arquitetura.zip",
			],
			"/patterns/states": [
				"marco-02/pacotes/estados.pdf",
				"marco-02/pacotes/estados.zip",
			],
		};
		for (const [route, files] of Object.entries(sources)) {
			await visit(route);
			const links = await page
				.locator(
					'main a[download][href$=".pdf"], main a[download][href$=".zip"]',
				)
				.evaluateAll((elements) => elements.map((el) => el.href));
			assert.equal(links.length, 2);
			for (let i = 0; i < links.length; i++) {
				const actual = await page.evaluate(async (url) => {
					const response = await fetch(url);
					if (!response.ok) throw new Error(`Download ${response.status}`);
					return Array.from(
						new Uint8Array(
							await crypto.subtle.digest(
								"SHA-256",
								await response.arrayBuffer(),
							),
						),
					)
						.map((byte) => byte.toString(16).padStart(2, "0"))
						.join("");
				}, links[i]);
				assert.equal(
					actual,
					createHash("sha256")
						.update(await readFile(`docs/entrega-chama/${files[i]}`))
						.digest("hex"),
				);
			}
			checks.push(`${route}: PDF and ZIP match source SHA256`);
			console.log(`PASS downloads ${route}`);
		}
	}
	if (PART === "navigation") {
		await visit("/patterns/operational-support");
		await page.locator('[data-node="talk"]').focus();
		await page.keyboard.press("Enter");
		await page
			.locator(".f01-detail")
			.getByRole("link", { name: /F02.2/ })
			.click();
		await expect(page.locator(".diagram-explorer")).toHaveAttribute(
			"data-sheet",
			"F02.2",
		);
		await page.goBack();
		await expect(page.locator("h1")).toHaveText("Apoio e ciência");
		await visit("/patterns/admin-follow-up#diagram-F04.2");
		await expect(page.locator(".diagram-explorer")).toHaveAttribute(
			"data-sheet",
			"F04.2",
		);
		await page.locator('[data-node="support"]').focus();
		await page.keyboard.press("Enter");
		await expect(
			page.locator(".f01-detail").getByRole("link", { name: /F03/ }),
		).toHaveAttribute("href", /operational-support/);
		await expect(
			page.locator(".f01-detail").getByRole("link", { name: /F05/ }),
		).toHaveAttribute("href", /store-availability/);
		await visit("/product/traceability");
		await expect(
			page.getByTestId("traceability").locator("tbody tr"),
		).toHaveCount(16);
		for (let i = 1; i <= 16; i++)
			await expect(
				page.locator(`#E${String(i).padStart(2, "0")}`),
			).toBeAttached();
		await visit("/product/decisions");
		await expect(
			page.getByTestId("canonical-decisions").locator("tbody tr"),
		).toHaveCount(11);
		await expect(page.getByTestId("canonical-decisions")).toContainText("D38");
		await visit("/rules");
		assert.equal(
			await page.getByTestId("canonical-rules").textContent(),
			await readFile("docs/product/rules.md", "utf8"),
		);
		await page.setViewportSize({ width: 390, height: 844 });
		await visit("/engineering/architecture#diagram-A03");
		await expect(page.locator(".diagram-explorer")).toHaveAttribute(
			"data-sheet",
			"A03",
		);
		await page.getByRole("button", { name: "Ampliar diagrama" }).click();
		await audit("A03-mobile-expanded");
		await page.keyboard.press("Escape");
		await page.getByRole("button", { name: "Menu", exact: true }).click();
		const nav = page.getByRole("navigation", {
			name: "Documentação",
			exact: true,
		});
		await nav.getByRole("button", { name: "Design", exact: true }).click();
		await nav.getByRole("button", { name: "Componentes", exact: true }).click();
		await nav.getByRole("link", { name: "Input", exact: true }).click();
		await expect(page.locator("h1")).toHaveText("Input");
		await expect(page.locator("main")).toBeFocused();
		const properties = page.getByRole("region", {
			name: "Propriedades de Input",
		});
		await properties.focus();
		await page.keyboard.press("ArrowRight");
		await expect
			.poll(() => properties.evaluate((el) => el.scrollLeft))
			.toBeGreaterThan(0);
		await visit("/product/journey#diagram-B01");
		await page.locator(".f01-text summary").click();
		const blueprint = page.getByRole("region", {
			name: "Blueprint: etapas e camadas",
		});
		await blueprint.focus();
		await page.keyboard.press("ArrowRight");
		await expect
			.poll(() => blueprint.evaluate((el) => el.scrollLeft))
			.toBeGreaterThan(0);
		await audit("B01-mobile-table");
		checks.push(
			"Cross-page/subsheet links, back/history, 16 source criteria, canonical rules, mobile modal/tree/focus",
		);
	}
	assert.deepEqual(errors, []);
	passed = true;
} catch (error) {
	await page
		.screenshot({ path: `${OUTPUT}/failure.png`, fullPage: true })
		.catch(() => {});
	throw error;
} finally {
	await writeFile(
		`${OUTPUT}/report.json`,
		JSON.stringify(
			{
				passed,
				origin: ORIGIN,
				theme: THEME,
				part: PART,
				offset: OFFSET,
				collection: COLLECTION,
				checkedAt: new Date().toISOString(),
				checks,
				audits,
				errors,
			},
			null,
			2,
		),
	);
	await browser.close();
}
console.log(
	`PASS central ${THEME}/${PART}/${COLLECTION}: ${checks.length} groups, ${audits.length} Axe audits`,
);
