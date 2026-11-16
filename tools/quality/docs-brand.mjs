import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import ts from "typescript";
const ORIGIN = process.env.CHAMA_DOCS_ORIGIN ?? "http://localhost:4423";
const OUTPUT =
	process.env.CHAMA_BRAND_OUTPUT ?? "output/playwright/chama-central-brand";
const PART = process.env.CHAMA_BRAND_PART ?? "all";
assert.ok(
	["all", "layout", "interaction"].includes(PART),
	"Unknown CHAMA_BRAND_PART",
);
const source = await readFile("apps/docs/src/navigation.ts", "utf8");
const js = ts.transpileModule(source, {
	compilerOptions: {
		target: ts.ScriptTarget.ES2022,
		module: ts.ModuleKind.ESNext,
	},
}).outputText;
const { Navigation } = await import(
	`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`
);
const routes = Navigation.map((item) => item.path);
const report = {
	origin: ORIGIN,
	part: PART,
	checks: [],
	audits: [],
	errors: [],
};
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(ORIGIN).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	locale: "pt-BR",
	reducedMotion: "reduce",
});
context.on("page", (p) => {
	p.on("pageerror", (e) => report.errors.push(e.message));
	p.on("console", (m) => {
		if (m.type() === "error") report.errors.push(m.text());
	});
	p.on("response", (r) => {
		if (r.status() >= 400) report.errors.push(`${r.status()} ${r.url()}`);
	});
});
const page = await context.newPage();
async function visit(route) {
	await page.goto(ORIGIN + route);
	await page.locator("main h1").first().waitFor();
	await page.evaluate(() => document.fonts.ready);
}
async function audit(name) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	report.audits.push({
		name,
		violations: result.violations.map((v) => ({
			id: v.id,
			nodes: v.nodes.map((n) => ({
				target: n.target,
				summary: n.failureSummary,
			})),
		})),
	});
	assert.equal(
		result.violations.length,
		0,
		JSON.stringify(report.audits.at(-1)),
	);
}
async function theme(value) {
	await page.evaluate((t) => {
		document.documentElement.dataset.docsTheme = t;
		document.documentElement.dataset.chamaTheme = t;
		localStorage.setItem("chama-docs-theme", t);
	}, value);
}
function luminance(hex) {
	if (hex.length === 4)
		hex = "#" + [...hex.slice(1)].map((char) => char + char).join("");
	const rgb = hex
		.replace("#", "")
		.match(/../g)
		.map((value) => parseInt(value, 16) / 255)
		.map((value) =>
			value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
		);
	return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function contrast(a, b) {
	const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (values[0] + 0.05) / (values[1] + 0.05);
}
const hash = (b) => createHash("sha256").update(b).digest("hex");
try {
	if (PART === "layout" || PART === "all") {
		const from = Number(process.env.CHAMA_BRAND_FROM ?? 0);
		const selected = routes.slice(
			from,
			from + Number(process.env.CHAMA_BRAND_LIMIT ?? routes.length),
		);
		for (const mode of process.env.CHAMA_BRAND_THEME
			? [process.env.CHAMA_BRAND_THEME]
			: ["light", "dark"]) {
			await visit("/");
			await theme(mode);
			for (const width of process.env.CHAMA_BRAND_WIDTH
				? [Number(process.env.CHAMA_BRAND_WIDTH)]
				: [1440, 390]) {
				await page.setViewportSize({ width, height: 1000 });
				for (const route of selected) {
					await visit(route);
					assert.equal(
						await page.evaluate(
							() => document.documentElement.scrollWidth > innerWidth,
						),
						false,
						`Overflow ${route} ${width}`,
					);
					assert.equal(
						await page.locator("main").count(),
						1,
						"one main in parent document",
					);
					await page.locator("main img").evaluateAll((images) =>
						images.forEach((img) => {
							img.loading = "eager";
						}),
					);
					await page.evaluate(async () => {
						await Promise.all([...document.images].map((img) => img.decode()));
					});
					await audit(`${route}-${width}-${mode}`);
					if (
						[
							"/brand",
							"/brand/aplicacoes",
							"/foundations",
							"/components",
							"/components/modal",
							"/components/dashboard-shell",
						].includes(route)
					)
						await page.screenshot({
							path: `${OUTPUT}/${mode}-${route.replaceAll("/", "_")}-${width}.png`,
							fullPage: true,
						});
					report.checks.push(`${mode} ${width} ${route}`);
					console.log(`PASS ${mode} ${width} ${route}`);
				}
			}
		}
	}
	if (PART === "interaction" || PART === "all") {
		for (const mode of process.env.CHAMA_BRAND_THEME
			? [process.env.CHAMA_BRAND_THEME]
			: ["light", "dark"]) {
			await visit("/");
			await theme(mode);
			await visit("/components/modal");
			const trigger = page.getByRole("button", {
				name: "Abrir diálogo de exemplo",
			});
			await trigger.click();
			assert.equal(await page.getByRole("dialog").isVisible(), true);
			await audit(`${mode}-modal-open`);
			assert.equal(
				await page
					.getByRole("dialog")
					.evaluate((el) => getComputedStyle(el).backgroundColor),
				mode === "dark" ? "rgb(28, 28, 28)" : "rgb(255, 255, 255)",
			);
			await page.keyboard.press("Escape");
			await expect(trigger).toBeFocused();
			await visit("/components/contact-detail");
			await page.getByLabel("Mensagem longa").check();
			await page.getByLabel("Conversa confirmada", { exact: true }).check();
			await page
				.getByRole("button", { name: "Mostrar detalhe de exemplo" })
				.click();
			await audit(`${mode}-contact-open`);
			assert.ok(await page.getByRole("dialog").locator(".status").isVisible());
			await page.keyboard.press("Escape");
			await visit("/components/pagination");
			for (let i = 0; i < 2; i++)
				await page.getByRole("button", { name: "Próxima página" }).click();
			assert.ok(
				await page.getByRole("button", { name: "Próxima página" }).isDisabled(),
			);
			await page
				.getByLabel("Quantidade de contatos fictícios")
				.selectOption("0");
			assert.equal(
				await page.getByRole("button", { name: "Próxima página" }).count(),
				0,
			);

			await visit("/components/select");
			await page.getByLabel("Situação de exemplo").selectOption("attended");
			assert.match(
				await page.locator(".docs-component-demo output").textContent(),
				/conversa confirmada/,
			);
			await audit(`${mode}-select`);
			await page.getByLabel("Desabilitar seleção").check();
			assert.ok(await page.getByLabel("Situação de exemplo").isDisabled());
			await visit("/components/textarea");
			await page
				.getByLabel("Contexto de exemplo")
				.fill("Mensagem de exemplo\nCom contexto em outra linha.");
			assert.match(
				await page.getByLabel("Contexto de exemplo").inputValue(),
				/outra linha/,
			);
			await audit(`${mode}-textarea`);
			await page.getByLabel("Desabilitar mensagem").check();
			assert.ok(await page.getByLabel("Contexto de exemplo").isDisabled());
			await visit("/components/field");
			await page
				.getByRole("button", { name: "Validar exemplo de Field" })
				.click();
			await expect(page.getByLabel("Referência no Field")).toHaveAttribute(
				"aria-invalid",
				"true",
			);
			await audit(`${mode}-field-error`);
			await page.getByLabel("Referência no Field").fill("0");
			await page
				.getByRole("button", { name: "Validar exemplo de Field" })
				.click();
			assert.match(
				await page.locator(".docs-component-demo output").textContent(),
				/preenchida/,
			);
			await visit("/components/brand");
			await page.getByLabel("Símbolo compacto").check();
			assert.equal(
				await page
					.locator(".docs-demo-stage .brand-approved")
					.getAttribute("data-compact"),
				"true",
			);
			await visit("/components/metric-card");
			await page.getByLabel("Tom do indicador").selectOption("success");
			await page.getByLabel("Compacto", { exact: true }).check();
			await page.getByLabel("Sem cartão").check();
			await audit(`${mode}-metric-success`);
			await visit("/components/state-transition");
			await page.getByRole("button", { name: "Alternar conteúdo" }).click();
			assert.match(
				await page.locator(".docs-component-demo output").textContent(),
				/conversa confirmada/,
			);
			await visit("/components/app-home-header");
			await page.getByLabel("Nome de exibição").fill("Ana Souza");
			let frame = page.frameLocator("iframe");
			await frame
				.getByRole("heading", { level: 1, name: "Bom dia, Ana!" })
				.waitFor();
			await frame.getByRole("button", { name: "Ajuda" }).click();
			assert.match(
				await frame.getByRole("status").textContent(),
				/Demonstração local/,
			);
			await audit(`${mode}-isolated-header`);
			await page.getByLabel("Nome de exibição").fill("ana@example.test");
			await frame
				.getByRole("heading", { level: 1, name: "Bom dia!" })
				.waitFor();
			await visit("/components/dashboard-shell");
			frame = page.frameLocator("iframe");
			await frame
				.getByRole("button", { name: "Atividade", exact: true })
				.first()
				.click();
			await frame
				.getByRole("heading", { level: 1, name: "Atividade" })
				.waitFor();
			await audit(`${mode}-isolated-dashboard`);
			await visit("/foundations");
			const [jsonDownload] = await Promise.all([
				page.waitForEvent("download"),
				page
					.getByRole("button", { name: "Baixar tokens do tema · JSON" })
					.click(),
			]);
			const tokens = JSON.parse(
				await readFile(await jsonDownload.path(), "utf8"),
			);
			assert.equal(tokens.mode, mode);
			assert.equal(
				tokens.roles.background.toUpperCase(),
				mode === "dark" ? "#121212" : "#F7F7F7",
			);

			const pairs = [
				["textPrimary", "background", 4.5],
				["textPrimary", "surface", 4.5],
				["textPrimary", "surfaceRaised", 4.5],
				["textSecondary", "background", 4.5],
				["textSecondary", "surface", 4.5],
				["textSecondary", "surfaceRaised", 4.5],
				["actionText", "actionBackground", 4.5],
				["actionText", "actionHover", 4.5],
				["actionText", "actionPressed", 4.5],
				["supportText", "supportBackground", 4.5],
				["link", "background", 4.5],
				["link", "surface", 4.5],
				...["success", "warning", "error", "info"].flatMap((key) => [
					[key, "surface", 4.5],
					[key, "surfaceRaised", 4.5],
				]),
				["borderControl", "surface", 3],
				["borderControl", "background", 3],
				["focus", "surface", 3],
				["focus", "surfaceRaised", 3],
			];
			report.contrasts ??= [];
			for (const [foreground, background, minimum] of pairs) {
				const ratio = contrast(
					tokens.roles[foreground],
					tokens.roles[background],
				);
				assert.ok(
					ratio >= minimum,
					`${mode}: ${foreground}/${background} contrast ${ratio}`,
				);
				report.contrasts.push({
					theme: mode,
					foreground,
					background,
					ratio: Number(ratio.toFixed(2)),
					minimum,
				});
			}
			if (mode === "dark") {
				const expected = JSON.parse(
					await readFile("packages/assets/src/tokens/ui-dark.json", "utf8"),
				).roles;
				for (const [key, value] of Object.entries(expected))
					assert.equal(
						tokens.roles[key].toUpperCase(),
						value.toUpperCase(),
						key,
					);
			}
			const [cssDownload] = await Promise.all([
				page.waitForEvent("download"),
				page
					.getByRole("button", { name: "Baixar tema completo · CSS" })
					.click(),
			]);
			assert.match(
				await readFile(await cssDownload.path(), "utf8"),
				/data-chama-theme/,
			);
			await visit("/brand/arquivos");
			const [kit] = await Promise.all([
				page.waitForEvent("download"),
				page.getByRole("link", { name: "Baixar brand kit 2.1.2" }).click(),
			]);
			assert.equal(
				hash(await readFile(await kit.path())),
				hash(await readFile("docs/brand/releases/chama-brand-kit-v2-1-2.zip")),
			);
			const links = await page
				.locator("main a[download]")
				.evaluateAll((nodes) => nodes.map((n) => n.href));
			for (const url of links) {
				const response = await context.request.get(url);
				assert.equal(response.status(), 200);
				assert.ok(!response.headers()["content-type"].includes("text/html"));
			}
			report.checks.push(
				`${mode}: modal, contact, pagination, Brand, MetricCard, transition, isolated demos, exports and kit`,
			);
		}
	}
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	await writeFile(
		`${OUTPUT}/${PART}-report.json`,
		JSON.stringify(report, null, 2),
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
