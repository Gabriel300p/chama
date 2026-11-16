import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { chooseFilter, choosePageSize } from "./admin-controls.mjs";

async function verifyAdmin({ page, origin, output }) {
	const results = [];
	const errors = [];
	const failures = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => {
		if (!request.failure()?.errorText.includes("ERR_ABORTED"))
			failures.push(`${request.url()}: ${request.failure()?.errorText}`);
	});
	await mkdir(output, { recursive: true });
	const now = new Date("2026-11-16T15:00:00Z");
	await page.clock.setFixedTime(now);
	const visit = async (path = "/") => {
		const target = new URL(path, origin);
		if (!target.searchParams.has("scenario"))
			target.searchParams.set("scenario", "normal");
		await page.goto(target.toString());
		await expect(page.getByText("Carregando contatos…")).toHaveCount(0);
	};
	const audit = async (name) => {
		const report = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
			.analyze();
		await writeFile(
			`${output}/axe-${name}.json`,
			JSON.stringify(report.violations, null, 2),
		);
		assert.equal(
			report.violations.length,
			0,
			report.violations
				.map(
					(item) =>
						`${item.id}: ${item.nodes.map((node) => node.target).join(", ")}`,
				)
				.join("\n"),
		);
	};
	const capture = async (name) => {
		await page.evaluate(() => document.fonts.ready);
		await page.screenshot({ path: `${output}/${name}.png`, fullPage: false });
	};
	const check = async (name, run) => {
		if (
			process.env.CHAMA_ADMIN_CHECK &&
			!new RegExp(process.env.CHAMA_ADMIN_CHECK).test(name)
		)
			return;
		try {
			await run();
			results.push({ name, passed: true });
			console.log(`PASS ${name}`);
		} catch (error) {
			results.push({ name, passed: false, error: error.message });
			await capture("failure");
			throw error;
		}
	};
	const metric = (index) =>
		page
			.getByRole("region", { name: "Indicadores dos contatos" })
			.getByRole("article")
			.nth(index)
			.locator("p")
			.nth(1);
	const rows = () =>
		page
			.getByRole("table", {
				name: "Solicitações de contato e situação do retorno",
			})
			.locator("tbody tr");
	try {
		await check(
			"Dashboard: períodos, gráfico, brand e pendências independentes do período",
			async () => {
				await page.setViewportSize({ width: 1440, height: 1080 });
				await visit();
				await expect(metric(0)).toHaveText("6");
				await expect(metric(1)).toHaveText("3");
				await expect(metric(3)).toHaveText("8 min");
				const fonts = await page
					.getByRole("heading", { name: "Visão geral", exact: true })
					.evaluate((element) => ({
						family: getComputedStyle(element).fontFamily,
						background: getComputedStyle(document.body).backgroundColor,
					}));
				assert(fonts.family.includes("Chama Display"));
				assert.equal(fonts.background, "rgb(18, 18, 18)");
				await page.getByRole("button", { name: "7 dias", exact: true }).click();
				const week = Number(await metric(0).textContent());
				assert(week > 6);
				await page
					.getByRole("button", { name: "30 dias", exact: true })
					.click();
				const month = Number(await metric(0).textContent());
				assert(month > week);
				await page.getByText("Ver valores", { exact: true }).click();
				const values = await page
					.locator(".chart-values tbody tr td:last-child")
					.allTextContents();
				assert.equal(
					values.reduce((sum, value) => sum + Number(value), 0),
					month,
				);
				await page.getByText("Ver valores", { exact: true }).click();
				await audit("dashboard-desktop");
				await capture("dashboard-desktop");
				await page.getByRole("button", { name: "Hoje", exact: true }).click();
				await page.clock.setFixedTime(new Date("2026-11-17T15:00:00Z"));
				await page.getByRole("button", { name: "Atualizar contatos" }).click();
				await expect(metric(0)).toHaveText("0");
				await expect(
					page
						.getByRole("list", { name: "Contatos aguardando conversa" })
						.getByRole("button"),
				).toHaveCount(3);
				await page
					.getByRole("link", { name: "Ver todos", exact: true })
					.click();
				await expect(page).toHaveURL(/period=all/);
				await expect(page).toHaveURL(/status=pending/);
				await expect(rows()).toHaveCount(3);
				await page.clock.setFixedTime(now);
			},
		);
		await check(
			"Tabela: paginação, tamanho, ordenação, reload e histórico do navegador",
			async () => {
				await visit("/contatos?period=30d");
				await expect(rows()).toHaveCount(10);
				await page.getByRole("button", { name: "Próxima página" }).click();
				await expect(page).toHaveURL(/page=2/);
				const secondPage = await rows().first().textContent();
				await page.reload();
				await expect(rows()).toHaveCount(10);
				assert.equal(await rows().first().textContent(), secondPage);
				await choosePageSize(page, 25);
				await expect(page).toHaveURL(/pageSize=25/);
				await expect(rows()).toHaveCount(25);
				await page
					.getByRole("combobox", { name: "Ordenar por", exact: true })
					.selectOption("reference");
				await page
					.getByRole("combobox", { name: "Direção da ordenação" })
					.selectOption("asc");
				await expect(rows().first()).toContainText("#1038");
				await page.getByRole("button", { name: "Pedido", exact: true }).click();
				await expect(
					page.getByRole("columnheader", { name: "Pedido", exact: true }),
				).toHaveAttribute("aria-sort", "descending");
				await chooseFilter(page, "Status", "Aguardando retorno");
				await expect(rows()).toHaveCount(3);
				await page.goBack();
				await expect(rows()).toHaveCount(25);
				await page.goForward();
				await expect(rows()).toHaveCount(3);
				await page
					.getByRole("button", { name: "Limpar filtros", exact: true })
					.click();
				await expect(rows()).toHaveCount(25);
				await audit("table-desktop");
				await capture("table-desktop");
			},
		);
		await check(
			"Filtros combinados e diálogo: dados, foco, scroll e consulta preservados",
			async () => {
				await visit("/contatos?period=30d");
				await chooseFilter(page, "Status", "Aguardando retorno");
				await chooseFilter(page, "Loja", "Loja da Esquina");
				await chooseFilter(page, "Entregador", "Rafael Oliveira");
				await page
					.getByRole("textbox", { name: "Buscar referência" })
					.fill("1042");
				await expect(rows()).toHaveCount(1);
				await page.reload();
				await expect(rows()).toHaveCount(1);
				const query = page.url();
				const trigger = page.getByRole("button", {
					name: "Ver pedido 1042",
					exact: true,
				});
				await trigger.click();
				const dialog = page.getByRole("dialog", {
					name: "Pedido 1042",
					exact: true,
				});
				await expect(dialog).toBeVisible();
				await expect(
					dialog.getByText("(11) 90000-0001", { exact: true }),
				).toBeVisible();
				await expect(
					dialog.getByText("(11) 90000-0011", { exact: true }),
				).toBeVisible();
				await expect(
					dialog.getByText("Aviso interno simulado", { exact: true }).first(),
				).toBeVisible();
				await audit("detail");
				await capture("detail");
				await page.keyboard.press("Escape");
				await expect(trigger).toBeFocused();
				assert.equal(page.url(), query);
				await chooseFilter(page, "Entregador", "Luana Santos");
				await expect(
					page.getByText("Nenhum contato corresponde aos filtros"),
				).toBeVisible();
				await page
					.getByRole("button", { name: "Limpar filtros", exact: true })
					.click();
				await expect(rows()).toHaveCount(10);
				assert.equal(new URL(page.url()).searchParams.get("period"), "30d");
				await choosePageSize(page, 10);
				await page.getByRole("button", { name: "Próxima página" }).click();
				await page.locator("#admin-scroll").evaluate((element) => {
					element.scrollTop = 420;
				});
				const before = await page
					.locator("#admin-scroll")
					.evaluate((element) => element.scrollTop);
				await rows()
					.nth(4)
					.getByRole("button", { name: /^Ver pedido/ })
					.click();
				await page.getByRole("button", { name: "Fechar", exact: true }).click();
				const after = await page
					.locator("#admin-scroll")
					.evaluate((element) => element.scrollTop);
				assert.equal(after, before);
			},
		);
		await check(
			"CSV e filtros pesquisáveis: teclado, chips e consulta completa",
			async () => {
				await page.setViewportSize({ width: 1440, height: 1080 });
				await visit("/contatos?period=all");
				await page.getByRole("button", { name: "Loja", exact: true }).click();
				const search = page.getByPlaceholder("Buscar loja…");
				await search.fill("Nenhuma loja aqui");
				await expect(
					page.getByText("Nenhuma opção encontrada", { exact: true }),
				).toBeVisible();
				await search.fill("Esquina");
				await expect(
					page.getByRole("option", { name: "Loja da Esquina", exact: true }),
				).toBeVisible();
				await audit("filter-popover");
				await capture("filter-popover");
				await search.press("ArrowDown");
				await search.press("Enter");
				await page.keyboard.press("Escape");
				await expect(page).toHaveURL(/store=esquina/);
				await page
					.getByRole("button", {
						name: "Remover filtro: Loja da Esquina",
						exact: true,
					})
					.click();
				await expect(page).toHaveURL(/store=all/);
				const total = Number(
					(
						await page.getByText(/^\d+ contatos encontrados$/).innerText()
					).match(/^\d+/)[0],
				);
				assert(total > 25);
				await page
					.getByRole("button", { name: "Ir para página 3", exact: true })
					.click();
				await expect(page).toHaveURL(/page=3/);
				const download = page.waitForEvent("download");
				await page
					.getByRole("button", { name: "Exportar CSV", exact: true })
					.click();
				const file = await download;
				assert.match(
					file.suggestedFilename(),
					/^chama-contatos-\d{4}-\d{2}-\d{2}\.csv$/,
				);
				const csv = await readFile(await file.path(), "utf8");
				assert(csv.startsWith("\uFEFF"));
				assert.equal(csv.split("\r\n").filter(Boolean).length, total + 1);
				assert(csv.includes('"Contato da loja"'));
				assert(csv.includes('"Entregador"'));
				assert(!csv.includes('"Detalhes"'));
				await visit("/configuracoes?section=table");
				await page
					.getByRole("checkbox", { name: "Loja / contato", exact: true })
					.uncheck();
				await page
					.getByRole("checkbox", { name: "Entregador", exact: true })
					.uncheck();
				await page
					.getByRole("button", { name: "Salvar alterações", exact: true })
					.click();
				await expect(
					page.getByText("Preferências da tabela salvas neste navegador."),
				).toBeVisible();
				await visit("/contatos?period=all&status=pending");
				const nextDownload = page.waitForEvent("download");
				await page
					.getByRole("button", { name: "Exportar CSV", exact: true })
					.click();
				const hiddenCsv = await readFile(
					await (await nextDownload).path(),
					"utf8",
				);
				assert.equal(hiddenCsv.split("\r\n").filter(Boolean).length, 4);
				assert(!hiddenCsv.includes('"Loja"'));
				assert(!hiddenCsv.includes('"Entregador"'));
				assert(!hiddenCsv.includes("Rafael Oliveira"));
				await visit("/configuracoes?section=table");
				await page
					.getByRole("checkbox", { name: "Loja / contato", exact: true })
					.check();
				await page
					.getByRole("checkbox", { name: "Entregador", exact: true })
					.check();
				await page
					.getByRole("button", { name: "Salvar alterações", exact: true })
					.click();
				await expect(
					page.getByText("Preferências da tabela salvas neste navegador."),
				).toBeVisible();
			},
		);
		await check(
			"Responsivo: shell, navegação móvel, cards e mensagem longa",
			async () => {
				for (const width of [1024, 390, 320]) {
					await page.setViewportSize({ width, height: 900 });
					await visit("/?period=7d");
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
					);
					await audit(`dashboard-${width}`);
					await capture(`dashboard-${width}`);
					if (width < 1024) {
						await page.getByRole("button", { name: "Abrir navegação" }).click();
						await audit(`navigation-${width}`);
						await page
							.getByRole("dialog", { name: "Navegação da operação" })
							.getByRole("link", { name: "Contatos", exact: true })
							.click();
					} else
						await page
							.getByRole("link", { name: "Contatos", exact: true })
							.click();
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
					);
					await audit(`table-${width}`);
					await capture(`table-${width}`);
				}
				await page.setViewportSize({ width: 390, height: 844 });
				await visit("/contatos?period=all&scenario=long&search=1042");
				const trigger = page.getByRole("button", {
					name: "Ver pedido 1042",
					exact: true,
				});
				await trigger.click();
				const dialog = page.getByRole("dialog");
				assert.equal(
					(await dialog.locator("p.whitespace-pre-wrap").textContent()).length,
					500,
				);
				await audit("detail-long-mobile");
				await capture("detail-mobile");
				await page.keyboard.press("Escape");
				await expect(trigger).toBeFocused();
			},
		);
		await check(
			"Vazio, carregamento, nova tentativa e links anteriores",
			async () => {
				await page.setViewportSize({ width: 1440, height: 1000 });
				await visit("/?scenario=empty");
				await expect(metric(0)).toHaveText("0");
				await expect(metric(3)).toHaveText("—");
				await audit("empty-dashboard");
				await capture("empty-dashboard");
				await visit("/contatos?scenario=empty");
				await expect(
					page.getByText("Nenhum contato corresponde aos filtros"),
				).toBeVisible();
				await expect(
					page.getByRole("button", { name: "Próxima página" }),
				).toBeDisabled();
				await audit("empty-table");
				await visit("/contatos?scenario=error");
				await expect(page.getByRole("alert")).toBeVisible();
				await audit("error");
				await page.getByRole("button", { name: "Tentar novamente" }).click();
				await expect(page.getByRole("alert")).toBeVisible();
				await expect(
					page.getByRole("button", { name: "Tentar novamente" }),
				).toBeEnabled();
				await visit("/contatos");
				await expect(rows()).toHaveCount(6);
				await page.goto(`${origin}/?scenario=loading`);
				await expect(page.getByText("Carregando contatos…")).toBeVisible();
				await audit("loading");
				await expect(page.getByText("Carregando contatos…")).toHaveCount(0, {
					timeout: 20000,
				});
				await visit("/?view=contacts&period=30d");
				await expect(page).toHaveURL(/\/contatos/);
				await expect(rows()).toHaveCount(10);
				await page.getByRole("button", { name: "Recolher navegação" }).click();
				await page
					.getByRole("link", { name: "Atividade", exact: true })
					.click();
				await expect(
					page.getByRole("heading", { name: "Atividade da operação" }),
				).toBeVisible();
				await visit("/?view=activity&period=7d");
				await expect(page).toHaveURL(/\/atividade/);
				await audit("activity");
			},
		);
		assert.deepEqual(errors, []);
		assert.deepEqual(failures, []);
	} finally {
		await writeFile(
			`${output}/report.json`,
			JSON.stringify(
				{ at: new Date().toISOString(), origin, results, errors, failures },
				null,
				2,
			),
		);
	}
	return results;
}
if (
	process.argv[1] &&
	import.meta.url === pathToFileURL(process.argv[1]).href
) {
	const browser = await chromium.launch({
		executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
		chromiumSandbox: true,
		downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
		args: process.env.CHAMA_BROWSER_HOST_RESOLVER
			? [`--host-resolver-rules=${process.env.CHAMA_BROWSER_HOST_RESOLVER}`]
			: [],
	});
	const context = await browser.newContext({
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	try {
		await verifyAdmin({
			page: await context.newPage(),
			origin:
				process.env.CHAMA_ADMIN_ORIGIN ??
				`http://localhost:${4322 + Number(process.env.CHAMA_QA_PORT_OFFSET ?? 0)}`,
			output: process.env.CHAMA_QA_OUTPUT ?? "output/playwright/admin-bboss",
		});
	} finally {
		await browser.close();
	}
}
export { verifyAdmin };
