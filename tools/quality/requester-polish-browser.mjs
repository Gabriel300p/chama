import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect } from "playwright/test";

async function verifyRequesterPolish({ page: parentPage, origin, output }) {
	const browser = parentPage.context().browser();
	assert(browser, "A suíte requer um browser com contextos isolados");
	// Playwright's clock belongs to BrowserContext, even when accessed through page.clock.
	const context = await browser.newContext({
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	const page = await context.newPage();
	const results = [];
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await mkdir(output, { recursive: true });
	await page.clock.setFixedTime(new Date("2026-11-16T15:00:00Z"));
	const visit = async (path = "contatos") => {
		await page.bringToFront();
		const target = new URL(`${origin}/${path}`);
		if (!target.searchParams.has("scenario"))
			target.searchParams.set("scenario", "normal");
		await page.goto(target.toString());
		await expect(page.locator(".loading-state:visible")).toHaveCount(0);
	};
	const chooseFilter = async (title, option) => {
		await page
			.getByRole("region", { name: "Filtros do histórico" })
			.getByRole("button", { name: new RegExp(`^${title}`) })
			.click();
		const popover = page.getByRole("dialog", { name: title, exact: true });
		await popover.getByRole("option", { name: option, exact: true }).click();
		await page.keyboard.press("Escape");
	};
	const pageSize = async (size) => {
		await page.getByRole("combobox", { name: "Contatos por página" }).click();
		await page.getByRole("option", { name: size, exact: true }).click();
	};
	const table = () =>
		page.getByRole("table", { name: "Histórico de contatos" });
	const rows = () => table().locator("tbody tr");
	const total = async () =>
		Number.parseInt(
			await page
				.getByRole("region", { name: "Histórico de contatos", exact: true })
				.locator("output")
				.innerText(),
			10,
		);
	const parameter = (key) => new URL(page.url()).searchParams.get(key);
	const audit = async (name) => {
		const result = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
			.analyze();
		await writeFile(
			`${output}/axe-${name}.json`,
			JSON.stringify(result.violations, null, 2),
		);
		assert.deepEqual(
			result.violations,
			[],
			result.violations
				.map(
					(violation) =>
						`${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`,
				)
				.join("\n"),
		);
	};
	const shot = async (name) => {
		await page.evaluate(() => document.fonts.ready);
		await page.screenshot({ path: `${output}/${name}.png`, fullPage: true });
	};
	const run = async (name, callback) => {
		try {
			await callback();
			results.push({ name, passed: true });
			console.log(`PASS ${name}`);
		} catch (error) {
			results.push({ name, passed: false, error: error.message });
			await shot("failure").catch(() => {});
			throw error;
		}
	};
	const submit = async (
		reference,
		message = "Combinar a entrada lateral com a portaria.",
	) => {
		await page.getByLabel("Referência do pedido").fill(reference);
		await page.getByLabel("O que precisa combinar?").fill(message);
		await page
			.getByRole("button", { name: "Pedir retorno", exact: true })
			.click();
		await expect(
			page
				.locator('[data-slot="toast"]')
				.filter({ hasText: `Pedido ${reference}.` }),
		).toBeVisible();
	};
	const download = async (filename) => {
		const pending = page.waitForEvent("download");
		await page
			.getByRole("button", { name: "Exportar CSV", exact: true })
			.click();
		const file = await pending;
		assert.equal(await file.failure(), null);
		assert.match(
			file.suggestedFilename(),
			/^chama-contatos-\d{4}-\d{2}-\d{2}\.csv$/,
		);
		await file.saveAs(`${output}/${filename}`);
		return readFile(`${output}/${filename}`);
	};
	try {
		await run(
			"Histórico: tabela, cartões, campos sem borda e acessibilidade",
			async () => {
				for (const width of [1440, 1024, 390, 320]) {
					await page.setViewportSize({ width, height: 1000 });
					await visit();
					if (width >= 768) await expect(rows()).toHaveCount(10);
					else
						await expect(
							page
								.getByRole("region", { name: "Contatos no histórico" })
								.getByRole("button", { name: /^Ver pedido / }),
						).toHaveCount(10);
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
					);
					assert(
						(
							await page
								.locator("input:visible,select:visible")
								.evaluateAll((nodes) =>
									nodes.map((node) => getComputedStyle(node).borderTopWidth),
								)
						).every((width) => width === "0px"),
					);
					await shot(`history-${width}`);
					await audit(`history-${width}`);
				}
			},
		);
		await run(
			"B-Boss: filtros pesquisáveis, expansão móvel e páginas numeradas",
			async () => {
				await page.setViewportSize({ width: 1440, height: 1000 });
				await visit();
				await expect(
					page.locator('[data-slot="responsive-crud-table"]'),
				).toBeVisible();
				await expect(
					page.locator('[data-slot="optimized-table"]'),
				).toBeVisible();
				await page
					.getByRole("region", { name: "Filtros do histórico" })
					.getByRole("button", { name: /^Situação/ })
					.click();
				const popover = page.getByRole("dialog", {
					name: "Situação",
					exact: true,
				});
				await expect(
					popover.getByRole("combobox", { name: "Buscar situação…" }),
				).toBeFocused();
				await shot("bboss-filter-open");
				await audit("bboss-filter-open");
				await popover.getByRole("combobox").fill("sem-opção");
				await expect(
					popover.getByText("Nenhuma situação encontrada"),
				).toBeVisible();
				await popover.getByRole("combobox").fill("");
				await popover
					.getByRole("option", { name: "Aguardando retorno", exact: true })
					.click();
				await expect(
					popover.getByRole("option", { name: "Limpar situação", exact: true }),
				).toBeVisible();
				await popover
					.getByRole("option", { name: "Limpar situação", exact: true })
					.click();
				await page.keyboard.press("Escape");
				await page
					.getByRole("button", { name: "Ir para página 2", exact: true })
					.click();
				await expect(page).toHaveURL(/page=2/);
				await expect(
					page.getByRole("button", { name: "Ir para página 2", exact: true }),
				).toHaveAttribute("aria-current", "page");
				await page.setViewportSize({ width: 390, height: 1000 });
				const cards = page.getByRole("region", {
					name: "Contatos no histórico",
				});
				await cards
					.getByRole("button", { name: "Expandir detalhes", exact: true })
					.first()
					.click();
				await expect(
					cards.getByRole("button", { name: "Recolher detalhes", exact: true }),
				).toHaveCount(1);
				await cards
					.getByRole("switch", { name: "Expandir todos", exact: true })
					.click();
				await expect(
					cards.getByRole("button", { name: "Recolher detalhes", exact: true }),
				).toHaveCount(10);
				await shot("bboss-mobile-expanded");
				await audit("bboss-mobile-expanded");
				await cards
					.getByRole("switch", { name: "Recolher todos", exact: true })
					.click();
				await expect(
					cards.getByRole("button", { name: "Expandir detalhes", exact: true }),
				).toHaveCount(10);
			},
		);
		await run(
			"Histórico: filtros combinados, indicadores e limpeza",
			async () => {
				await page.setViewportSize({ width: 1440, height: 1000 });
				await visit();
				const initialTotal = await total();
				await chooseFilter("Período", "Hoje");
				await expect(rows()).toHaveCount(4);
				await chooseFilter("Situação", "Aguardando retorno");
				await expect(rows()).toHaveCount(2);
				await page.getByLabel("Buscar pedido ou mensagem").fill("APARTAMENTO");
				await expect(rows()).toHaveCount(1);
				await expect(
					page.getByRole("button", { name: "Ver pedido 1043", exact: true }),
				).toBeVisible();
				await shot("history-filtered");
				await page
					.getByRole("button", { name: "Limpar busca", exact: true })
					.click();
				await expect(rows()).toHaveCount(2);
				await expect(
					page.getByLabel("Buscar pedido ou mensagem"),
				).toBeFocused();
				await page
					.getByRole("button", {
						name: "Remover filtro de situação",
						exact: true,
					})
					.click();
				await expect(rows()).toHaveCount(4);
				await page
					.getByRole("button", { name: "Limpar filtros", exact: true })
					.click();
				assert.equal(await total(), initialTotal);
				assert.equal(parameter("period"), "all");
			},
		);
		await run(
			"Histórico: ordenação, tamanho de página e voltar/avançar",
			async () => {
				await table()
					.getByRole("button", { name: "Pedido", exact: true })
					.click();
				await expect(
					table().getByRole("columnheader", { name: "Pedido", exact: true }),
				).toHaveAttribute("aria-sort", "ascending");
				await expect(rows().first()).toContainText("1038");
				await pageSize("25");
				await expect(rows()).toHaveCount(25);
				await page
					.getByRole("button", { name: "Próxima página", exact: true })
					.click();
				await expect(page).toHaveURL(/page=2/);
				await page.goBack();
				await expect(page).toHaveURL(/page=1/);
				await page.goForward();
				await expect(page).toHaveURL(/page=2/);
				assert.equal(parameter("pageSize"), "25");
				await pageSize("50");
				await expect(rows()).toHaveCount(50);
				assert.equal(parameter("page"), "1");
			},
		);
		await run(
			"Histórico: colunas, URL, recarga e CSV de todos os resultados",
			async () => {
				await visit("contatos?page=2&sort=reference&direction=asc");
				await expect(rows()).toHaveCount(10);
				await page
					.getByRole("button", { name: "Colunas", exact: true })
					.click();
				await expect(
					page.getByRole("menuitemcheckbox", { name: "Pedido", exact: true }),
				).toBeDisabled();
				await page
					.getByRole("menuitemcheckbox", { name: "Mensagem", exact: true })
					.click();
				await page
					.getByRole("menuitemcheckbox", { name: "Situação", exact: true })
					.click();
				await expect(
					table().getByRole("columnheader", { name: "Mensagem", exact: true }),
				).toHaveCount(0);
				assert.equal(parameter("page"), "2");
				await shot("history-columns");
				await page.keyboard.press("Escape");
				await expect(
					page.getByRole("button", { name: "Colunas", exact: true }),
				).toBeFocused();
				await page.reload();
				await expect(rows()).toHaveCount(10);
				await expect(
					table().getByRole("columnheader", { name: "Situação", exact: true }),
				).toHaveCount(0);
				assert.equal(parameter("hidden"), "message,status");
				const csv = await download("visible-columns.csv");
				assert.equal(csv.subarray(0, 3).toString("hex"), "efbbbf");
				const lines = csv.toString("utf8").slice(1).trimEnd().split("\r\n");
				assert.equal(lines[0], '"Pedido";"Solicitado em"');
				assert.equal(lines.length - 1, await total());
				assert(lines[1].startsWith('"1038";'));
				assert(!csv.includes(Buffer.from("Mensagem")));
				await page.goBack();
				await expect(
					table().getByRole("columnheader", { name: "Situação", exact: true }),
				).toBeVisible();
				await page.goForward();
				await expect(
					table().getByRole("columnheader", { name: "Situação", exact: true }),
				).toHaveCount(0);
				await page
					.getByRole("button", { name: "Colunas", exact: true })
					.click();
				await page
					.getByRole("menuitem", { name: "Restaurar colunas", exact: true })
					.click();
				await expect(table().getByRole("columnheader")).toHaveCount(5);
				assert.equal(parameter("page"), "2");
			},
		);
		await run(
			"Histórico: vazio inicial, busca sem resultados e URL inválida",
			async () => {
				await page
					.getByLabel("Buscar pedido ou mensagem")
					.fill("NENHUM-CONTATO");
				await expect(
					page.getByRole("heading", {
						name: "Nenhum contato corresponde aos filtros",
						exact: true,
					}),
				).toBeVisible();
				await expect(
					page.getByRole("button", { name: "Exportar CSV", exact: true }),
				).toBeDisabled();
				await shot("history-no-results");
				await audit("history-no-results");
				await page
					.getByRole("button", { name: "Limpar filtros", exact: true })
					.last()
					.click();
				await expect(rows()).toHaveCount(10);
				await visit("contatos?scenario=empty");
				await expect(
					page.getByRole("heading", {
						name: "Seu histórico começa no primeiro pedido",
						exact: true,
					}),
				).toBeVisible();
				await shot("history-empty");
				await audit("history-empty");
				await visit(
					"contatos?page=999&pageSize=999&sort=bad&direction=bad&hidden=reference,message,unknown",
				);
				await expect(rows()).not.toHaveCount(0);
				await expect(
					table().getByRole("columnheader", { name: "Pedido", exact: true }),
				).toBeVisible();
				await expect(
					table().getByRole("columnheader", { name: "Mensagem", exact: true }),
				).toHaveCount(0);
				assert.equal(
					parameter("page"),
					String(Math.ceil((await total()) / 10)),
				);
			},
		);
		await run(
			"Toasts: foco, pausa por mouse/teclado, ação e fechamento",
			async () => {
				await visit("?scenario=empty");
				await submit("TOAST-1");
				const toast = page.locator('[data-slot="toast"]');
				await expect(page.getByLabel("Referência do pedido")).toBeFocused();
				await shot("toast-desktop");
				await audit("toast");
				await toast.hover();
				await page.waitForTimeout(5500);
				await expect(toast).toBeVisible();
				await page.mouse.move(10, 900);
				await expect(toast).toHaveCount(0, { timeout: 6000 });
				await submit("TOAST-2");
				const action = toast.getByRole("button", {
					name: "Ver solicitação",
					exact: true,
				});
				await action.focus();
				await page.waitForTimeout(5500);
				await expect(toast).toBeVisible();
				await action.press("Enter");
				const dialog = page.getByRole("dialog", {
					name: "Pedido TOAST-2",
					exact: true,
				});
				await expect(dialog).toBeVisible();
				await expect(toast).toHaveCount(0);
				await expect(dialog).toContainText("(11) 90000-0001");
				await expect(dialog).not.toContainText(/CH-[A-Z0-9]/);
				await shot("details-refined");
				await audit("details-refined");
				await page.keyboard.press("Escape");
				await expect(page.getByLabel("Referência do pedido")).toBeFocused();
				await submit("TOAST-3");
				await toast
					.getByRole("button", { name: "Fechar notificação", exact: true })
					.click();
				await expect(toast).toHaveCount(0);
			},
		);
		await run(
			"CSV: download com mensagem completa, aspas, quebras e fórmulas",
			async () => {
				await visit("?scenario=empty");
				await submit("=1+1", '=SUM(1;2)\nCombinar acesso "lateral".');
				await page
					.getByRole("link", { name: "Meus contatos", exact: true })
					.click();
				await expect(rows()).toHaveCount(1);
				const csv = (await download("special-characters.csv")).toString("utf8");
				assert(
					csv.includes('"\'=1+1";"\'=SUM(1;2)\nCombinar acesso ""lateral""."'),
				);
			},
		);
		await run(
			"Solicitante móvel: toast e detalhe sem overflow e com movimento reduzido",
			async () => {
				await page.setViewportSize({ width: 390, height: 844 });
				await visit("?scenario=empty");
				await submit("MOBILE");
				const toast = page.locator('[data-slot="toast"]');
				assert.equal(
					await toast.evaluate((node) => getComputedStyle(node).animationName),
					"none",
				);
				assert(
					await page.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
				);
				await shot("toast-mobile");
				await audit("toast-mobile");
				await toast
					.getByRole("button", { name: "Ver solicitação", exact: true })
					.click();
				await expect(
					page.getByRole("dialog", { name: "Pedido MOBILE", exact: true }),
				).toBeVisible();
				await shot("details-mobile");
				await audit("details-mobile");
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
		await context.close();
	}
	return results;
}
export { verifyRequesterPolish };
