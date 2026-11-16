import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { chooseFilter } from "./admin-controls.mjs";

async function verifyAdminSettings({ page, origin, output }) {
	const results = [],
		errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await mkdir(output, { recursive: true });
	await page.clock.setFixedTime(new Date("2026-11-16T15:00:00Z"));
	await page.setViewportSize({ width: 1440, height: 1080 });
	const visit = async (path = "/configuracoes") => {
		const target = new URL(path, origin);
		if (!target.searchParams.has("scenario"))
			target.searchParams.set("scenario", "normal");
		await page.goto(target.toString());
		await expect(page.getByRole("main")).toBeVisible({ timeout: 15000 });
		await expect(page.getByText("Carregando configurações…")).toHaveCount(0);
	};
	const panel = (name) => page.getByRole("tabpanel", { name, exact: true });
	const save = (name) =>
		panel(name).getByRole("button", { name: "Salvar alterações", exact: true });
	const store = (name) =>
		page
			.getByRole("listitem")
			.filter({ has: page.getByRole("heading", { name, exact: true }) });
	const rows = () =>
		page
			.getByRole("table", {
				name: "Solicitações de contato e situação do retorno",
			})
			.locator("tbody tr");
	const shot = async (name) => {
		await page.evaluate(() => document.fonts.ready);
		await page.screenshot({ path: `${output}/${name}.png` });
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
	const check = async (name, run) => {
		if (
			process.env.CHAMA_SETTINGS_CHECK &&
			!new RegExp(process.env.CHAMA_SETTINGS_CHECK).test(name)
		)
			return;
		try {
			await run();
			results.push({ name, passed: true });
			console.log(`PASS ${name}`);
		} catch (error) {
			results.push({ name, passed: false, error: error.message });
			await shot("failure");
			throw error;
		}
	};
	try {
		await check(
			"Operação: motivo obrigatório, pausa, cancelamento, retomada e isolamento",
			async () => {
				await visit();
				await expect(
					page.getByRole("heading", { name: "Disponibilidade das lojas" }),
				).toBeVisible();
				await audit("operation-desktop");
				await shot("operation-desktop");
				const trigger = page.getByRole("button", {
					name: "Pausar Loja da Esquina",
					exact: true,
				});
				await trigger.click();
				await page.getByRole("button", { name: "Confirmar pausa" }).click();
				await expect(
					page.getByText("Informe o motivo da pausa."),
				).toBeVisible();
				await expect(
					page.getByRole("textbox", { name: "Motivo da pausa" }),
				).toBeFocused();
				await page
					.getByRole("textbox", { name: "Motivo da pausa" })
					.fill("   ");
				await page.getByRole("button", { name: "Confirmar pausa" }).click();
				await expect(
					page.getByText("Informe o motivo da pausa."),
				).toBeVisible();
				await page
					.getByRole("textbox", { name: "Motivo da pausa" })
					.fill("Equipe em reorganização.");
				await audit("pause-dialog");
				await shot("pause-dialog");
				await page
					.getByRole("button", { name: "Cancelar", exact: true })
					.click();
				await expect(trigger).toBeFocused();
				await expect(
					store("Loja da Esquina").getByText("Disponível", { exact: true }),
				).toBeVisible();
				await trigger.click();
				await page
					.getByRole("textbox", { name: "Motivo da pausa" })
					.fill(" Equipe em reorganização. ");
				await page.getByRole("button", { name: "Confirmar pausa" }).click();
				await expect(page.getByRole("dialog")).toHaveCount(0);
				await expect(
					store("Loja da Esquina").getByText("Pausada", { exact: true }),
				).toBeVisible();
				await expect(store("Loja da Esquina")).toContainText(
					"Equipe em reorganização.",
				);
				await expect(
					store("Mercado Central").getByText("Disponível", { exact: true }),
				).toBeVisible();
				await shot("paused-desktop");
				await page.getByRole("link", { name: "Contatos", exact: true }).click();
				await expect(rows()).toHaveCount(6);
				await page
					.getByRole("link", { name: "Configurações", exact: true })
					.click();
				await expect(
					store("Loja da Esquina").getByText("Pausada", { exact: true }),
				).toBeVisible();
				await page
					.getByRole("button", { name: "Retomar Loja da Esquina" })
					.click();
				await page
					.getByRole("button", { name: "Cancelar", exact: true })
					.click();
				await expect(
					store("Loja da Esquina").getByText("Pausada", { exact: true }),
				).toBeVisible();
				await page
					.getByRole("button", { name: "Retomar Loja da Esquina" })
					.click();
				await page.getByRole("button", { name: "Confirmar retomada" }).click();
				await expect(
					store("Loja da Esquina").getByText("Disponível", { exact: true }),
				).toBeVisible();
				await expect(store("Loja da Esquina")).not.toContainText(
					"Equipe em reorganização.",
				);
			},
		);
		await check(
			"Atenção: validação, rascunhos, descarte e efeito sem mudar atendimento",
			async () => {
				await visit();
				const input = page.getByRole("spinbutton", {
					name: "Tempo de atenção, em minutos",
				});
				await input.fill("0");
				await save("Operação").click();
				await expect(
					page.getByText("Informe pelo menos 1 minuto."),
				).toBeVisible();
				await input.fill("30");
				await page.getByRole("tab", { name: "Tabela", exact: true }).click();
				await page
					.getByRole("checkbox", { name: "Entregador", exact: true })
					.uncheck();
				await page.getByRole("tab", { name: "Operação", exact: true }).click();
				await expect(input).toHaveValue("30");
				await page.getByRole("link", { name: "Contatos", exact: true }).click();
				await expect(
					page.getByRole("dialog", { name: "Descartar alterações?" }),
				).toBeVisible();
				await page.getByRole("button", { name: "Continuar editando" }).click();
				await expect(input).toHaveValue("30");
				await save("Operação").click();
				await expect(save("Operação")).toBeDisabled();
				await expect(
					page.getByText("Tempo de atenção atualizado.").last(),
				).toBeVisible();
				await page.getByRole("tab", { name: "Tabela", exact: true }).click();
				await panel("Tabela")
					.getByRole("button", { name: "Descartar", exact: true })
					.click();
				await expect(
					page.getByRole("checkbox", { name: "Entregador", exact: true }),
				).toBeChecked();
				await page
					.getByRole("link", { name: "Visão geral", exact: true })
					.click();
				await expect(
					page.getByRole("region", { name: "Indicadores dos contatos" }),
				).toBeVisible();
				await expect(page.locator("[data-attention]")).toHaveCount(0);
				await page
					.getByRole("link", { name: "Configurações", exact: true })
					.click();
				await input.fill("10");
				await save("Operação").click();
				await expect(save("Operação")).toBeDisabled();
				await expect(
					page.getByText("Tempo de atenção atualizado.").last(),
				).toBeVisible();
				await page.getByRole("link", { name: "Contatos", exact: true }).click();
				await expect(page.locator("[data-attention]:visible")).toHaveCount(3);
				await expect(rows()).toHaveCount(6);
				await page
					.getByRole("link", { name: "Configurações", exact: true })
					.click();
				await input.fill("45");
				await page.getByRole("link", { name: "Contatos", exact: true }).click();
				await page.getByRole("button", { name: "Descartar e sair" }).click();
				await expect(rows()).toHaveCount(6);
				await page
					.getByRole("link", { name: "Configurações", exact: true })
					.click();
				await expect(input).toHaveValue("10");
				await page.reload();
				await expect(input).toHaveValue("15");
			},
		);
		await check(
			"Tabela: salvar, persistir, colunas, densidade, URL e falha de armazenamento",
			async () => {
				await visit("/configuracoes?section=table");
				await page
					.getByRole("checkbox", { name: "Entregador", exact: true })
					.uncheck();
				await page
					.getByRole("checkbox", { name: "Espera", exact: true })
					.uncheck();
				await page
					.getByRole("combobox", { name: "Densidade", exact: true })
					.selectOption("compact");
				await page
					.getByRole("combobox", {
						name: "Quantidade padrão por página",
						exact: true,
					})
					.selectOption("25");
				await save("Tabela").click();
				await expect(
					page.getByText("Preferências da tabela salvas neste navegador."),
				).toBeVisible();
				await audit("table-settings-desktop");
				await shot("table-settings-desktop");
				await page.reload();
				await expect(
					page.getByRole("checkbox", { name: "Entregador", exact: true }),
				).not.toBeChecked();
				await page.getByRole("link", { name: "Contatos", exact: true }).click();
				await chooseFilter(
					page,
					"Período de criação",
					"Limpar período de criação",
				);
				await expect(rows()).toHaveCount(25);
				await expect(
					page.getByRole("columnheader", { name: "Entregador", exact: true }),
				).toHaveCount(0);
				await expect(
					page.getByRole("columnheader", { name: "Espera", exact: true }),
				).toHaveCount(0);
				await expect(
					page.getByRole("columnheader", { name: "Situação", exact: true }),
				).toBeVisible();
				assert.equal(
					await rows()
						.first()
						.locator("td")
						.first()
						.evaluate((element) => getComputedStyle(element).paddingTop),
					"8px",
				);
				await visit("/contatos?period=all&pageSize=10");
				await expect(rows()).toHaveCount(10);
				await page.reload();
				await expect(rows()).toHaveCount(10);
				await page
					.getByRole("link", { name: "Configurações", exact: true })
					.click();
				await page.getByRole("link", { name: "Contatos", exact: true }).click();
				await expect(rows()).toHaveCount(25);
				await page.setViewportSize({ width: 390, height: 900 });
				await visit("/contatos?period=all&status=pending");
				const cards = page.getByRole("region", {
					name: "Solicitações de contato e situação do retorno",
				});
				await expect(
					cards.getByRole("button", { name: /^Ver pedido/ }),
				).toHaveCount(3);
				await expect(cards.getByText("Rafael Oliveira")).toHaveCount(0);
				await expect(cards.getByText(/^Há /)).toHaveCount(0);
				await expect(cards.locator("[data-attention]")).toHaveCount(2);
				await audit("cards-preferences-mobile");
				await shot("cards-preferences-mobile");
				await page.setViewportSize({ width: 1440, height: 1080 });
				await visit("/configuracoes?section=table");
				await page.evaluate(() => {
					Storage.prototype.setItem = () => {
						throw new DOMException("Quota cheia", "QuotaExceededError");
					};
				});
				await page
					.getByRole("combobox", { name: "Densidade", exact: true })
					.selectOption("comfortable");
				await save("Tabela").click();
				await expect(page.getByRole("alert")).toContainText(
					"Não foi possível salvar neste navegador",
				);
				await expect(save("Tabela")).toBeEnabled();
				await panel("Tabela")
					.getByRole("button", { name: "Descartar", exact: true })
					.click();
				await expect(
					page.getByRole("combobox", { name: "Densidade", exact: true }),
				).toHaveValue("compact");
				await page.reload();
				await expect(
					page.getByRole("combobox", { name: "Densidade", exact: true }),
				).toHaveValue("compact");
			},
		);
		await check(
			"Estados e responsividade: erro, nova tentativa, carregamento e teclado",
			async () => {
				await visit("/configuracoes?settingsScenario=read-error");
				await expect(page.getByRole("alert")).toContainText(
					"carregar as configurações",
				);
				await page.getByRole("button", { name: "Tentar novamente" }).click();
				await expect(
					page.getByRole("heading", { name: "Disponibilidade das lojas" }),
				).toBeVisible();
				await visit("/configuracoes?settingsScenario=save-error");
				await page
					.getByRole("button", { name: "Pausar Loja da Esquina" })
					.click();
				await page
					.getByRole("textbox", { name: "Motivo da pausa" })
					.fill("Pausa para organização");
				await page.getByRole("button", { name: "Confirmar pausa" }).click();
				await expect(page.getByRole("alert")).toContainText(
					"estado anterior foi mantido",
				);
				await expect(
					page.getByRole("textbox", { name: "Motivo da pausa" }),
				).toHaveValue("Pausa para organização");
				await page.getByRole("button", { name: "Confirmar pausa" }).click();
				await expect(page.getByRole("dialog")).toHaveCount(0);
				await expect(
					store("Loja da Esquina").getByText("Pausada", { exact: true }),
				).toBeVisible();
				await page.reload();
				await expect(
					store("Loja da Esquina").getByText("Disponível", { exact: true }),
				).toBeVisible();
				await page.goto(`${origin}/configuracoes?settingsScenario=slow`);
				await expect(page.getByText("Carregando configurações…")).toBeVisible();
				await expect(page.getByText("Carregando configurações…")).toHaveCount(
					0,
				);
				for (const width of [1024, 390, 320]) {
					await page.setViewportSize({ width, height: 1000 });
					await visit();
					await expect(
						page.getByRole("heading", { name: "Disponibilidade das lojas" }),
					).toBeVisible();
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
					);
					await audit(`operation-${width}`);
					await shot(`operation-${width}`);
					await page.getByRole("tab", { name: "Tabela", exact: true }).focus();
					await page.keyboard.press("Enter");
					await expect(panel("Tabela")).toBeVisible();
					await audit(`table-${width}`);
					await shot(`table-${width}`);
				}
			},
		);
		assert.deepEqual(errors, []);
	} finally {
		await writeFile(
			`${output}/report.json`,
			JSON.stringify(
				{ at: new Date().toISOString(), origin, results, errors },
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
		args: process.env.CHAMA_BROWSER_HOST_RESOLVER
			? [`--host-resolver-rules=${process.env.CHAMA_BROWSER_HOST_RESOLVER}`]
			: [],
	});
	const context = await browser.newContext({
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	try {
		await verifyAdminSettings({
			page: await context.newPage(),
			origin: process.env.CHAMA_ADMIN_ORIGIN ?? "http://localhost:4322",
			output: process.env.CHAMA_QA_OUTPUT ?? "output/playwright/admin-settings",
		});
	} finally {
		await browser.close();
	}
}
export { verifyAdminSettings };
