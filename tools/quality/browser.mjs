import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const OUTPUT = "output/playwright/chama-ui-review/after";
const PORT_OFFSET = Number(process.env.CHAMA_QA_PORT_OFFSET ?? 0);
const Origins = Object.fromEntries(
	Object.entries({ loja: 4320, entregador: 4321, admin: 4322 }).map(
		([app, port]) => [app, `http://localhost:${port + PORT_OFFSET}`],
	),
);
const results = [];
const errors = [];
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	locale: "pt-BR",
	reducedMotion: "reduce",
});
context.on("page", (page) =>
	page.on("pageerror", (error) => errors.push(error.message)),
);
const page = await context.newPage();
async function check(name, run) {
	try {
		await run();
		results.push({ name, passed: true });
		console.log(`PASS ${name}`);
	} catch (error) {
		results.push({ name, passed: false, error: error.message });
		await page.screenshot({
			path: `${OUTPUT}/failure-${results.length}.png`,
			fullPage: true,
		});
		throw error;
	}
}
async function visit(app, query = "") {
	await page.goto(Origins[app] + "/" + query);
	await page.locator(".loading-state").waitFor({ state: "detached" });
	await page.waitForTimeout(650);
}
async function audit(name) {
	const report = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	await writeFile(
		`${OUTPUT}/axe-${name}.json`,
		JSON.stringify(report.violations, null, 2),
	);
	assert.equal(
		report.violations.length,
		0,
		report.violations
			.map(
				(v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
			)
			.join("\n"),
	);
}
try {
	await check(
		"Layouts responsivos e acessibilidade das três aplicações",
		async () => {
			for (const [app, sizes] of Object.entries({
				loja: [
					[1440, 1000],
					[1024, 768],
					[390, 844],
				],
				entregador: [
					[390, 844],
					[360, 740],
				],
				admin: [
					[1440, 1000],
					[1024, 768],
					[390, 844],
				],
			})) {
				for (const [width, height] of sizes) {
					await page.setViewportSize({ width, height });
					await visit(app);
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
						`${app} overflow ${width}`,
					);
					await page.screenshot({
						path: `${OUTPUT}/${app}-${width}.png`,
						fullPage: app !== "entregador",
					});
					if (app === "entregador") {
						const action = await page.locator(".confirm-trigger").boundingBox();
						const panel = await page.locator(".contact-sheet").boundingBox();
						assert(
							action.y + action.height <= panel.y,
							"Ações não podem ser cobertas pela lista no cenário inicial",
						);
					}
					await audit(`${app}-${width}`);
					console.log(`AUDIT ${app} ${width}`);
				}
			}
		},
	);
	await check(
		"Loja: passo a passo vazio dá lugar ao primeiro pedido de retorno",
		async () => {
			for (const width of [1440, 390]) {
				await page.setViewportSize({ width, height: 1000 });
				await visit("loja", "?scenario=empty");
				await expect(page.locator(".journey-steps > li")).toHaveCount(3);
				await expect(
					page.getByText("Você chama", { exact: true }),
				).toBeVisible();
				await expect(page.locator(".recent-list")).toHaveCount(0);
				await page.evaluate(() => document.fonts.ready);
				assert(
					await page
						.locator(".store-brand img")
						.evaluate((img) => img.naturalWidth > 0),
				);
				assert(
					await page.evaluate(() =>
						document.fonts.check('550 24px "Chama Display"'),
					),
				);
				assert(
					await page.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
				);
				await audit(`loja-vazio-${width}`);
				await page.screenshot({
					path: `${OUTPUT}/loja-vazio-${width}.png`,
					fullPage: true,
				});
			}
			await page.getByLabel("Referência do pedido").fill("PRIMEIRO");
			await page
				.getByLabel("O que precisa combinar?")
				.fill("Combinar o acesso pela portaria.");
			await page
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(
				page.getByText("Pronto! Retorno solicitado para PRIMEIRO."),
			).toBeVisible();
			await expect(page.locator(".journey-card")).toHaveCount(0);
			await expect(page.locator(".recent-list > li")).toHaveCount(1);
			await page.locator(".recent-list button").click();
			await expect(
				page.getByRole("dialog", { name: "Pedido PRIMEIRO", exact: true }),
			).toBeVisible();
			await audit("loja-primeiro-dialogo-mobile");
			await page.keyboard.press("Escape");
			await expect(page.locator(".recent-list button")).toBeFocused();
		},
	);
	await check(
		"Loja: validação, referência zero, envio e contexto do contato",
		async () => {
			await page.setViewportSize({ width: 1440, height: 1000 });
			await visit("loja");
			await page
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(page.getByLabel("Referência do pedido")).toBeFocused();
			await page.getByLabel("Referência do pedido").fill("0");
			await page
				.getByLabel("O que precisa combinar?")
				.fill("Combinar a entrada lateral com a portaria.");
			await page.getByRole("button", { name: "Alterar", exact: true }).click();
			await page.getByLabel("Seu nome (opcional)").fill("Marina");
			await page.getByLabel("Telefone com DDD").fill("1");
			await page.getByRole("button", { name: "Concluir edição" }).click();
			await expect(page.getByLabel("Telefone com DDD")).toBeFocused();
			await page.getByLabel("Telefone com DDD").fill("11900000001");
			await page.getByRole("button", { name: "Concluir edição" }).click();
			await expect(page.getByLabel("Telefone com DDD")).toHaveCount(0);
			await page
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(
				page.getByText("Pronto! Retorno solicitado para 0."),
			).toBeVisible();
			await expect(page.getByLabel("Referência do pedido")).toHaveValue("");
			await page
				.locator(".recent-list button")
				.filter({ hasText: "Pedido 0" })
				.click();
			await expect(
				page.getByRole("dialog", { name: "Pedido 0", exact: true }),
			).toBeVisible();
			await expect(
				page.getByText("Telefone interno do entregador"),
			).toHaveCount(0);
			await audit("loja-detalhe");
			await page.getByRole("button", { name: "Fechar", exact: true }).click();
			await expect(
				page.locator(".recent-list button").filter({ hasText: "Pedido 0" }),
			).toBeFocused();
		},
	);
	await check(
		"Loja: histórico separado preserva rascunho e pagina contatos",
		async () => {
			await page.getByLabel("Referência do pedido").fill("RASCUNHO");
			await page
				.getByLabel("O que precisa combinar?")
				.fill("Manter esta mensagem ao consultar o histórico.");
			await page
				.getByRole("link", { name: "Meus contatos", exact: true })
				.click();
			await expect(page.locator(".history-list > li")).toHaveCount(10);
			await audit("loja-historico");
			await page.screenshot({
				path: `${OUTPUT}/loja-historico.png`,
				fullPage: true,
			});
			await page.getByRole("button", { name: "Próxima página" }).click();
			await expect(page).toHaveURL(/page=2/);
			await page
				.getByRole("combobox", { name: "Situação" })
				.selectOption("pending");
			await expect(page.locator(".history-list > li")).toHaveCount(3);
			await page
				.getByRole("link", { name: "Pedir retorno", exact: true })
				.click();
			await expect(page.getByLabel("Referência do pedido")).toHaveValue(
				"RASCUNHO",
			);
			await expect(page.getByLabel("O que precisa combinar?")).toHaveValue(
				"Manter esta mensagem ao consultar o histórico.",
			);
			await expect(page.locator(".recent-list > li")).toHaveCount(3);
		},
	);
	await check(
		"Loja: duplicidade mantém rascunho e permite reenvio consciente",
		async () => {
			await page.getByLabel("Referência do pedido").fill("1042");
			await page
				.getByLabel("O que precisa combinar?")
				.fill("Contexto adicional para o mesmo pedido.");
			await page
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(
				page.getByRole("dialog", {
					name: "Já existe uma solicitação pendente",
				}),
			).toBeVisible();
			await page
				.getByRole("button", { name: "Consultar contato", exact: true })
				.click();
			await expect(
				page.getByRole("dialog", { name: "Pedido 1042", exact: true }),
			).toBeVisible();
			await page.getByRole("button", { name: "Fechar", exact: true }).click();
			await expect(page.getByLabel("O que precisa combinar?")).toHaveValue(
				"Contexto adicional para o mesmo pedido.",
			);
			await page
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await page
				.getByRole("button", { name: "Enviar novamente", exact: true })
				.click();
			await expect(
				page.getByText("Pronto! Retorno solicitado para 1042."),
			).toBeVisible();
		},
	);
	await check(
		"Loja: carregamento, mensagem longa e falha preservam o contexto",
		async () => {
			await page.setViewportSize({ width: 390, height: 844 });
			await page.goto(`${Origins.loja}/?scenario=loading`);
			await expect(page.getByText("Carregando contatos…")).toBeVisible();
			await expect(page.locator(".journey-card")).toHaveCount(0);
			await expect(page.locator(".recent-list > li")).toHaveCount(2);
			await visit("loja", "?scenario=long");
			await page.locator(".recent-list button").first().click();
			await expect(page.locator(".detail-message")).toHaveText(
				/Precisamos combinar o acesso/,
			);
			assert.equal(
				(await page.locator(".detail-message").textContent()).length,
				500,
			);
			await audit("loja-mensagem-longa-mobile");
			assert(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
			);
			await visit("loja", "?scenario=error");
			await page.getByLabel("Referência do pedido").fill("MANTER");
			await page
				.getByLabel("O que precisa combinar?")
				.fill("Não perder o contexto desta tentativa.");
			await page
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(page.locator(".error-banner")).toBeVisible();
			await expect(page.getByLabel("Referência do pedido")).toHaveValue(
				"MANTER",
			);
			await expect(page.getByLabel("O que precisa combinar?")).toHaveValue(
				"Não perder o contexto desta tentativa.",
			);
			await audit("loja-falha-envio-mobile");
		},
	);
	await check(
		"Entregador: lista parcialmente visível, expansão e seleção",
		async () => {
			await page.setViewportSize({ width: 390, height: 844 });
			await visit("entregador", "?scenario=incoming");
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1042" }),
			).toBeVisible();
			const sheet = await page.locator(".contact-sheet").boundingBox();
			assert(
				sheet.y > 600 && sheet.y < 660,
				"Lista deve ocupar a base da tela",
			);
			const row = await page.locator(".sheet-row").first().boundingBox();
			assert(
				row.y < 844 && row.y + row.height > sheet.y,
				"Primeiro contato deve ser visível sem abrir a lista",
			);
			await page
				.getByRole("button", { name: "Expandir lista", exact: true })
				.click();
			await expect(page.locator(".contact-sheet")).toHaveAttribute(
				"data-expanded",
				"true",
			);
			await page
				.locator(".sheet-row")
				.filter({ hasText: "Pedido 1043" })
				.click();
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1043" }),
			).toBeVisible();
			await expect(page.locator(".contact-sheet")).toHaveAttribute(
				"data-expanded",
				"false",
			);
			await expect(
				page.getByText("Chegou mais um contato. Veja na lista abaixo."),
			).toBeVisible({ timeout: 20000 });
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1043" }),
			).toBeVisible();
			await expect(
				page.getByRole("link", { name: "Ligar para a loja" }),
			).toHaveAttribute("href", "tel:+5511900000001");
		},
	);
	await check(
		"Entregador: diálogo, cancelamento e confirmação explícita",
		async () => {
			const trigger = page.getByRole("button", {
				name: "Já falei com a loja",
			});
			await trigger.click();
			await audit("entregador-confirmacao");
			await page
				.getByRole("button", { name: "Ainda não", exact: true })
				.click();
			await expect(trigger).toBeFocused();
			await trigger.click();
			await page
				.getByRole("button", { name: "Sim, já falei", exact: true })
				.click();
			await expect(page.getByText("Conversa confirmada!")).toBeVisible();
			await page
				.getByRole("button", { name: "Expandir lista", exact: true })
				.click();
			await page.getByRole("button", { name: /^Atendidos/ }).click();
			await expect(
				page.locator(".sheet-row").filter({ hasText: "Pedido 1043" }),
			).toBeVisible();
			await page.getByRole("button", { name: "Ver mais contatos" }).click();
			await expect(page.locator(".sheet-row")).toHaveCount(40);
			await page.locator(".sheet-scroll").evaluate((el) => el.scrollTo(0, 0));
			await page.screenshot({
				path: `${OUTPUT}/entregador-atendidos.png`,
				fullPage: true,
			});
		},
	);
	await check("Entregador: gesto de arrastar e mensagem longa", async () => {
		await visit("entregador", "?scenario=long");
		const handle = await page.locator("[data-vaul-handle]").boundingBox();
		assert(handle);
		await page.mouse.move(
			handle.x + handle.width / 2,
			handle.y + handle.height / 2,
		);
		await page.mouse.down();
		await page.mouse.move(195, 120, { steps: 20 });
		await page.mouse.up();
		await expect(page.locator(".contact-sheet")).toHaveAttribute(
			"data-expanded",
			"true",
		);
		await page.getByRole("button", { name: "Recolher lista" }).click();
		await page
			.getByRole("button", { name: "Já falei com a loja" })
			.scrollIntoViewIfNeeded();
		await page.getByRole("button", { name: "Já falei com a loja" }).click();
		await expect(
			page.getByRole("dialog", { name: "Já conseguiu falar com a loja?" }),
		).toBeVisible();
		await page.getByRole("button", { name: "Ainda não" }).click();
		await page.screenshot({
			path: `${OUTPUT}/entregador-mensagem-longa.png`,
			fullPage: true,
		});
	});
	await check(
		"Admin: painel, períodos reais, paginação e métricas do conjunto completo",
		async () => {
			await page.setViewportSize({ width: 1440, height: 1000 });
			await visit("admin");
			await expect(
				page.getByRole("heading", { name: "Visão geral", exact: true }),
			).toBeVisible();
			await expect(page.locator(".contacts-panel")).toHaveCount(0);
			const total = async () =>
				Number(
					await page
						.locator(".metrics article")
						.first()
						.locator("p")
						.nth(1)
						.innerText(),
				);
			const today = await total();
			await page.getByRole("button", { name: "7 dias", exact: true }).click();
			const week = await total();
			assert(week > today);
			await page.getByRole("button", { name: "30 dias", exact: true }).click();
			const month = await total();
			assert(month > week);
			await page.getByText("Ver valores", { exact: true }).click();
			const values = await page
				.locator(".chart-values tbody tr td:last-child")
				.allTextContents();
			assert.equal(
				values.reduce((sum, n) => sum + Number(n), 0),
				month,
			);
			await page.getByText("Ver valores", { exact: true }).click();
			await page.screenshot({
				path: `${OUTPUT}/admin-30dias.png`,
				fullPage: true,
			});
			await page.getByRole("link", { name: "Contatos", exact: true }).click();
			await expect(page.locator("tbody tr")).toHaveCount(10);
			assert.equal(await total(), month);
			await page.getByRole("button", { name: "Próxima página" }).click();
			await expect(page).toHaveURL(/page=2/);
			assert.equal(await total(), month);
			await page.reload();
			await expect(page.locator("tbody tr")).toHaveCount(10);
			assert.equal(await total(), month);
			await audit("admin-contatos");
			await page.screenshot({
				path: `${OUTPUT}/admin-contatos.png`,
				fullPage: true,
			});
			await visit("admin", "?view=activity&period=7d");
			await expect(page).toHaveURL(/\/atividade/);
			await expect(page.locator(".activity-panel")).toBeVisible();
		},
	);
	await check(
		"Admin: filtros combinados, URL e detalhe de operação",
		async () => {
			await page.setViewportSize({ width: 1440, height: 1000 });
			await visit("admin", "contatos");
			await expect(page.locator("tbody tr")).toHaveCount(6);
			await page
				.getByRole("combobox", { name: "Status", exact: true })
				.selectOption("pending");
			await page
				.getByRole("combobox", { name: "Loja", exact: true })
				.selectOption("esquina");
			await page
				.getByRole("combobox", { name: "Entregador", exact: true })
				.selectOption("rafael");
			await page
				.getByRole("textbox", { name: "Buscar referência" })
				.fill("1042");
			await expect(page.locator("tbody tr")).toHaveCount(1);
			await page.reload();
			await expect(page.locator("tbody tr")).toHaveCount(1);
			await expect(
				page.getByRole("textbox", { name: "Buscar referência" }),
			).toHaveValue("1042");
			await page
				.getByRole("button", { name: "Ver pedido 1042", exact: true })
				.click();
			await expect(
				page.getByText("Telefone interno do entregador"),
			).toBeVisible();
			await audit("admin-detalhe");
			await page.getByRole("button", { name: "Fechar", exact: true }).click();
			await expect(
				page.getByRole("button", { name: "Ver pedido 1042", exact: true }),
			).toBeFocused();
			await page
				.getByRole("combobox", { name: "Entregador", exact: true })
				.selectOption("luana");
			await expect(
				page.getByText("Nenhum contato corresponde aos filtros"),
			).toBeVisible();
			await page.getByRole("button", { name: "Limpar", exact: true }).click();
			await expect(page.locator("tbody tr")).toHaveCount(6);
			await page.getByRole("button", { name: "Recolher navegação" }).click();
			await page.getByRole("link", { name: "Atividade", exact: true }).click();
			await expect(page.locator(".activity-panel")).toBeVisible();
		},
	);
	await check(
		"Estados vazios, opção de tentar novamente e dupla independente",
		async () => {
			for (const app of Object.keys(Origins)) {
				await visit(app, "?scenario=empty");
				await audit(`${app}-vazio`);
				await visit(app, "?scenario=error");
				await expect(
					page.getByRole("button", { name: /Tentar novamente/ }),
				).toBeVisible();
				await visit(app, "?participant=central");
				if (app !== "admin") {
					await expect(
						page.getByText("Rafael Oliveira", { exact: true }),
					).toHaveCount(0);
				}
			}
		},
	);
	assert.equal(errors.length, 0, errors.join("\n"));
} finally {
	await writeFile(
		`${OUTPUT}/report.json`,
		JSON.stringify({ at: new Date().toISOString(), results, errors }, null, 2),
	);
	await browser.close();
}
