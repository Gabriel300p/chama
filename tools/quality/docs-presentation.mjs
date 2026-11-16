import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = process.env.CHAMA_DOCS_ORIGIN ?? "http://127.0.0.1:4423";
const output =
	process.env.CHAMA_PRESENTATION_OUTPUT ??
	"output/playwright/chama-central-wefit";
const part = process.env.CHAMA_PRESENTATION_PART ?? "all";
assert.ok(["all", "layout", "interaction", "extended"].includes(part));
const steps = [
	"problema",
	"decisoes",
	"solucao",
	"marca",
	"construcao",
	"evidencias",
];
const report = {
	origin,
	part,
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
	downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
	args: process.env.CHAMA_DOCS_RESOLVE
		? [
				`--host-resolver-rules=MAP ${new URL(origin).hostname} ${process.env.CHAMA_DOCS_RESOLVE}`,
			]
		: [],
});
const context = await browser.newContext({
	reducedMotion: "reduce",
	locale: "pt-BR",
	viewport: { width: 1440, height: 1000 },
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
async function visit(path) {
	await page.goto(origin + path);
	await expect(page.locator("h1")).toHaveCount(1);
	await page.evaluate(async () => {
		await document.fonts.ready;
		for (const img of document.images) img.loading = "eager";
		await Promise.all([...document.images].map((img) => img.decode()));
	});
}
async function audit(name) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	const violations = result.violations.map((item) => ({
		id: item.id,
		nodes: item.nodes.map((node) => ({
			target: node.target,
			summary: node.failureSummary,
		})),
	}));
	report.audits.push({ name, violations });
	assert.deepEqual(violations, [], name);
}
try {
	if (part === "all" || part === "layout") {
		for (const theme of ["light", "dark"]) {
			await visit("/");
			await page.evaluate((value) => {
				localStorage.setItem("chama-docs-theme", value);
			}, theme);
			for (const width of [1440, 390]) {
				await page.setViewportSize({ width, height: 1000 });
				for (const route of [
					"/",
					"/apresentacao",
					...steps.map((step) => `/apresentacao/${step}`),
					"/engineering/process",
				]) {
					await visit(route);
					await expect(page.locator("html")).toHaveAttribute(
						"data-chama-theme",
						theme,
					);
					assert.equal(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
						true,
						`Overflow ${route}`,
					);
					assert.equal(await page.locator("main").count(), 1);
					assert.equal(
						await page.evaluate(
							() =>
								document.fonts.check('550 32px "Chama Display"') &&
								document.fonts.check('400 16px "Manrope Variable"'),
						),
						true,
					);
					await audit(`${theme}-${width}-${route}`);
					if (
						[
							"/",
							"/apresentacao/problema",
							"/apresentacao/solucao",
							"/apresentacao/construcao",
						].includes(route)
					)
						await page.screenshot({
							path: `${output}/${theme}-${width}-${route === "/" ? "home" : route.split("/").at(-1)}.png`,
							fullPage: true,
						});
					report.checks.push(
						`Layout, images, fonts and Axe ${theme} ${width} ${route}`,
					);
					console.log(`PASS ${theme} ${width} ${route}`);
				}
			}
		}
	}
	if (part === "all" || part === "interaction") {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await visit("/");
		await page
			.getByRole("navigation", { name: "Documentação", exact: true })
			.getByRole("link", { name: "Apresentar o case" })
			.click();
		await expect(page).toHaveURL(`${origin}/apresentacao`);
		await expect(page.locator("h1")).toBeFocused();
		for (let index = 0; index < steps.length; index++) {
			const chapters = page.getByRole("navigation", {
				name: "Etapas da apresentação",
			});
			await expect(chapters.getByRole("link")).toHaveCount(6);
			await expect(chapters.locator('[aria-current="page"]')).toHaveCount(1);
			assert.ok(
				(
					await chapters.locator('[aria-current="page"]').getAttribute("href")
				).endsWith(steps[index]),
			);
			if (index < steps.length - 1) {
				await page
					.getByRole("navigation", { name: "Continuar apresentação" })
					.getByRole("link")
					.last()
					.focus();
				await page.keyboard.press("Enter");
				await expect(page).toHaveURL(
					`${origin}/apresentacao/${steps[index + 1]}`,
				);
				await expect(page.locator("h1")).toBeFocused();
			}
		}
		await page.goBack();
		await expect(page).toHaveURL(`${origin}/apresentacao/construcao`);
		await page.reload();
		await expect(
			page.getByRole("heading", { name: "IA propõe. O critério decide." }),
		).toBeVisible();
		const oldTheme = await page
			.locator("html")
			.getAttribute("data-chama-theme");
		await page.getByRole("switch", { name: "Tema escuro" }).click();
		await expect(page.locator("html")).toHaveAttribute(
			"data-chama-theme",
			oldTheme === "dark" ? "light" : "dark",
		);
		await page.getByRole("link", { name: "Voltar à Central" }).click();
		await page.reload();
		await expect(page.locator("html")).toHaveAttribute(
			"data-chama-theme",
			oldTheme === "dark" ? "light" : "dark",
		);
		report.checks.push(
			"Home entry, keyboard progression, focus, browser history, deep reload and shared theme persistence",
		);
		await visit("/apresentacao/solucao");
		await page.locator(".presentation-detail summary").click();
		await expect(page.locator(".presentation-detail ol li")).toHaveCount(4);
		await audit("demo-guide-expanded");
		const demos = await page.locator(".demo-links a").evaluateAll((nodes) =>
			nodes.map((node) => ({
				href: node.href,
				target: node.target,
				rel: node.rel,
			})),
		);
		assert.equal(demos.length, 3);
		assert.equal(new Set(demos.map((demo) => new URL(demo.href).port)).size, 3);
		assert.ok(
			demos.every(
				(demo) => demo.target === "_blank" && demo.rel.includes("noreferrer"),
			),
		);
		if (!new URL(origin).hostname.match(/^(localhost|127\.0\.0\.1)$/)) {
			for (const demo of demos) {
				const probe = await context.newPage();
				const response = await probe.goto(demo.href);
				assert.equal(response.status(), 200);
				assert.match(await response.text(), /<div id="root">/);
				await expect(probe.locator("h1").first()).toBeVisible();
				await probe.close();
			}
		}
		report.checks.push(
			"Four-step live-demo guide and three independent app destinations",
		);
		await page.setViewportSize({ width: 390, height: 844 });
		await visit("/foundations");
		const toc = page.locator(".docs-mobile-toc");
		await expect(toc).not.toHaveAttribute("open", "");
		assert.ok(
			(await page.locator("h1").boundingBox()).y < (await toc.boundingBox()).y,
		);
		await toc.locator("summary").focus();
		await page.keyboard.press("Enter");
		await expect(toc).toHaveAttribute("open", "");
		await toc.getByRole("link", { name: "Tokens em uso" }).click();
		await expect(page).toHaveURL(`${origin}/foundations#tokens`);
		await page.getByRole("button", { name: "Menu", exact: true }).click();
		const navigation = page.getByRole("navigation", {
			name: "Documentação",
			exact: true,
		});
		await navigation.getByRole("link", { name: "Apresentar o case" }).focus();
		await page.keyboard.press("Escape");
		await expect(
			page.getByRole("button", { name: "Menu", exact: true }),
		).toBeFocused();
		await expect(
			page.getByRole("button", { name: "Menu", exact: true }),
		).toHaveAttribute("aria-expanded", "false");
		await audit("mobile-toc-and-menu");
		await visit("/rules");
		const rulesRegion = page.getByRole("region", {
			name: "Regras canônicas completas",
		});
		await rulesRegion.focus();
		await page.keyboard.press("ArrowDown");
		await expect
			.poll(() => rulesRegion.evaluate((element) => element.scrollTop))
			.toBeGreaterThan(0);
		await audit("keyboard-readable-canonical-rules");
		await visit("/components");
		await expect(page.locator(".brand-chapter-grid a")).toHaveCount(24);
		await visit("/apresentacao/evidencias");
		const evidenceUrl = new URL(
			await page
				.getByRole("link", { name: /Consultar relatório técnico/ })
				.getAttribute("href"),
			origin,
		).href;
		const evidence = await page.evaluate(async (url) => {
			const response = await fetch(url);
			return { status: response.status, body: await response.json() };
		}, evidenceUrl);
		assert.equal(evidence.status, 200);
		const evidenceReport = evidence.body;
		assert.ok(evidenceReport.results.length >= 8);
		assert.ok(evidenceReport.results.every((result) => result.passed));
		report.checks.push(
			"Mobile index placement, keyboard disclosure/anchor, menu Escape/focus, 24-entry catalogue and actual evidence JSON",
		);
	}

	if (part === "all" || part === "extended") {
		for (const theme of ["light", "dark"]) {
			await page.setViewportSize({ width: 1440, height: 1000 });
			await visit("/");
			await page.evaluate(
				(value) => localStorage.setItem("chama-docs-theme", value),
				theme,
			);
			await visit("/components/data-table");
			const table = page.locator(".docs-component-demo table");
			await expect(table.locator("tbody tr").first()).toContainText(
				"Exemplo C",
			);
			await page
				.getByRole("button", { name: "Espera em minutos", exact: true })
				.click();
			await expect(table.locator("tbody tr").first()).toContainText(
				"Exemplo B",
			);
			await audit(`${theme}-controlled-table-sorted`);
			await page.setViewportSize({ width: 390, height: 844 });
			await expect(page.locator(".docs-table-mobile-example")).toHaveCount(3);
			await expect(table).not.toBeVisible();
			await page.setViewportSize({ width: 1440, height: 1000 });
			await visit("/components/data-pagination");
			await page
				.getByRole("button", { name: "Próxima página", exact: true })
				.click();
			await expect(page.locator(".docs-component-demo")).toContainText(
				"2 de 4",
			);
			await page.getByRole("combobox", { name: "Exemplos por página" }).click();
			await page.getByRole("option", { name: "25", exact: true }).click();
			await expect(page.locator(".docs-component-demo")).toContainText(
				"1 de 2",
			);
			await page.getByLabel("Sem registros na paginação").check();
			await expect(
				page.getByRole("button", { name: "Próxima página", exact: true }),
			).toBeDisabled();
			await visit("/components/text-filter");
			const search = page.getByRole("textbox", { name: "Buscar nos exemplos" });
			await search.fill("ABC");
			await page
				.getByRole("button", { name: "Limpar busca", exact: true })
				.click();
			await expect(search).toBeFocused();
			await expect(search).toHaveValue("");
			await visit("/components/select-filter");
			await page
				.getByRole("button", { name: /^Situação dos exemplos/ })
				.click();
			await page
				.getByRole("option", { name: "Conversa confirmada", exact: true })
				.click();
			await page.keyboard.press("Escape");
			await expect(page.locator(".docs-component-demo output")).toHaveText(
				"Conversa confirmada.",
			);
			await visit("/components/filter-toolbar");
			await page.getByLabel("Buscar na barra de exemplo").fill("ABC");
			await page
				.getByRole("button", { name: /^Filtrar situação na barra/ })
				.click();
			await page
				.getByRole("option", { name: "Aguardando retorno", exact: true })
				.click();
			await page.keyboard.press("Escape");
			await expect(page.locator(".docs-component-demo output")).toHaveText(
				"2 filtros ativos.",
			);
			await page
				.getByRole("button", { name: "Remover filtro: Busca: ABC" })
				.click();
			await expect(page.locator(".docs-component-demo output")).toHaveText(
				"1 filtros ativos.",
			);
			await page
				.getByRole("button", { name: "Limpar filtros", exact: true })
				.click();
			await expect(page.locator(".docs-component-demo output")).toHaveText(
				"0 filtros ativos.",
			);
			await visit("/components/column-visibility");
			const columns = page.getByRole("button", {
				name: "Colunas",
				exact: true,
			});
			await columns.click();
			await expect(
				page.getByRole("menuitemcheckbox", { name: "Referência", exact: true }),
			).toHaveAttribute("aria-disabled", "true");
			await page
				.getByRole("menuitemcheckbox", { name: "Mensagem", exact: true })
				.click();
			await audit(`${theme}-column-menu-open`);
			await page.keyboard.press("Escape");
			await expect(columns).toBeFocused();
			await expect(page.locator(".docs-component-demo output")).toHaveText(
				"Colunas visíveis: Referência.",
			);
			await columns.click();
			await page.getByRole("menuitem", { name: "Restaurar colunas" }).click();
			await expect(page.locator(".docs-component-demo output")).toContainText(
				"Referência, Mensagem",
			);
			await visit("/components/export-csv");
			const [download] = await Promise.all([
				page.waitForEvent("download"),
				page.getByRole("button", { name: "Exportar CSV", exact: true }).click(),
			]);
			assert.equal(download.suggestedFilename(), "exemplo-central.csv");
			const csv = await readFile(await download.path(), "utf8");
			assert.ok(csv.startsWith("\uFEFF"));
			assert.ok(csv.includes('Mensagem com ""aspas""'));
			assert.ok(csv.includes("'=1+1"));
			await page.getByLabel("Sem dados para exportar").check();
			await expect(
				page.getByRole("button", { name: "Exportar CSV", exact: true }),
			).toBeDisabled();
			await visit("/components/service-notice");
			await page
				.getByLabel("Estado da conexão de exemplo")
				.selectOption("connected");
			await expect(page.locator(".docs-component-demo output")).toHaveCount(0);
			await page.getByLabel("Cenário local isolado de exemplo").check();
			await expect(page.locator(".docs-component-demo output")).toContainText(
				"Cenário local isolado",
			);
			await audit(`${theme}-service-notice-isolated`);
			await visit("/components/toast");
			await page.getByLabel("Manter aviso até fechar").check();
			for (const type of ["success", "error", "warning", "info"]) {
				await page.getByLabel("Tipo do aviso de exemplo").selectOption(type);
				const trigger = page.getByRole("button", {
					name: "Mostrar aviso de exemplo",
				});
				await trigger.click();
				await expect(trigger).toBeFocused();
				await expect(page.locator('[data-slot="toast"]')).toHaveCount(1);
				await audit(`${theme}-toast-${type}-portal`);
				if (type === "success") {
					await page
						.getByRole("button", { name: "Experimentar ação", exact: true })
						.click();
					await expect(page.locator(".docs-component-demo output")).toHaveText(
						"Ação do aviso executada.",
					);
				} else
					await page
						.getByRole("button", { name: "Fechar notificação", exact: true })
						.click();
				await expect(page.locator('[data-slot="toast"]')).toHaveCount(0);
			}
			report.checks.push(
				`${theme}: table sort/mobile renderer, pagination, filters/chips/reset, column portal, CSV bytes/disabled, service notice and four toast types/action/focus`,
			);
		}
	}
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	await writeFile(
		`${output}/${part}-report.json`,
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
