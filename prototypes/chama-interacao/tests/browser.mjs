import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const BASE = process.env.CHAMA_PROTO_URL ?? "http://localhost:4311";
const OUTPUT = "output/playwright/chama-interacao";
const AXE_SCRIPT =
	process.env.CHAMA_PROTO_AXE_SCRIPT ??
	path.resolve("node_modules/axe-core/axe.min.js");
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: "/usr/bin/google-chrome",
	headless: true,
	chromiumSandbox: true,
});
const context = await browser.newContext({
	colorScheme: "light",
	reducedMotion: "reduce",
});
const store = await context.newPage();
const courier = await context.newPage();
await store.setViewportSize({ width: 1440, height: 1100 });
await courier.setViewportSize({ width: 390, height: 844 });
const report = {
	base: BASE,
	checks: [],
	audits: [],
	layouts: [],
	errors: [],
	limitations: [
		"Chrome em Linux; larguras móveis emuladas, não aparelhos físicos",
		"Link tel: conferido sem efetuar chamada",
		"Arrasto de lista por ponteiro emulado; touchscreen físico pendente",
		"Fluxo do protótipo; não é validação dos apps de produção",
	],
};
for (const page of [store, courier])
	page.on("pageerror", (error) => report.errors.push(error.message));
const sleep = (duration) =>
	new Promise((resolve) => setTimeout(resolve, duration));
async function eventually(check) {
	const until = Date.now() + 12000;
	let last;
	while (Date.now() < until) {
		try {
			await check();
			return;
		} catch (error) {
			last = error;
			await sleep(150);
		}
	}
	throw last;
}
async function check(name, run) {
	await run();
	report.checks.push(name);
	console.log(`PASS ${name}`);
}
async function api(endpoint, options = {}) {
	const response = await context.request.fetch(
		`${BASE}/__prototype/api${endpoint}`,
		options,
	);
	return response.json();
}
async function control(input) {
	return api("/control", { method: "POST", data: input });
}
async function contacts(role = "store", participant = "esquina") {
	return (await api(`/contacts?role=${role}&participant=${participant}`)).data
		.contacts;
}
async function create(
	reference,
	storeId = "esquina",
	message = "Precisamos combinar o acesso pela entrada lateral.",
) {
	const scenario = (await api("/scenario")).data;
	return api("/contacts", {
		method: "POST",
		data: {
			sessionId: scenario.sessionId,
			storeId,
			operationId: crypto.randomUUID(),
			data: { reference, contactName: "Marina", phone: "11900000001", message },
		},
	});
}
async function fill(
	reference,
	message = "Precisamos combinar o acesso pela entrada lateral.",
) {
	await store
		.getByLabel("Referência do pedido", { exact: true })
		.fill(reference);
	await store
		.getByLabel("O que o entregador precisa saber?", { exact: true })
		.fill(message);
}
async function visible(locator) {
	await locator.waitFor({ state: "visible", timeout: 12000 });
}
async function screenshot(page, name, fullPage = true) {
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({
		path: path.join(OUTPUT, `${name}.png`),
		fullPage,
	});
}
async function audit(page, name) {
	await page.addScriptTag({ path: AXE_SCRIPT });
	const result = await page.evaluate(async () =>
		window.axe.run(document, {
			runOnly: {
				type: "tag",
				values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
			},
		}),
	);
	const violations = result.violations.map(({ id, nodes }) => ({
		id,
		targets: nodes.map((node) => node.target),
	}));
	report.audits.push({ name, violations });
	assert.deepEqual(violations, [], `Acessibilidade: ${name}`);
}

try {
	await control({ action: "reset" });
	await Promise.all([
		store.goto(`${BASE}/loja.html`),
		courier.goto(`${BASE}/entregador.html`),
	]);
	await store
		.getByRole("combobox", { name: "Loja", exact: true })
		.selectOption("esquina");
	await courier
		.getByRole("combobox", { name: "Entregador", exact: true })
		.selectOption("rafael");
	await visible(
		store.getByRole("button", { name: "Solicitar contato", exact: true }),
	);
	await check(
		"Validação mantém campos e foco no primeiro inválido",
		async () => {
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await visible(
				store.getByText("Informe a referência do pedido.", { exact: true }),
			);
			assert.equal(
				await store
					.getByLabel("Referência do pedido", { exact: true })
					.evaluate((node) => node === document.activeElement),
				true,
			);
			assert.equal((await contacts()).length, 0);
		},
	);
	await check(
		"Envio duplo registra uma vez e aparece no outro app",
		async () => {
			await fill("0");
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.dblclick();
			await visible(store.getByText(/Solicitação registrada/));
			await visible(
				courier.getByRole("heading", { name: "Referência 0", exact: true }),
			);
			assert.equal((await contacts()).length, 1);
			assert.equal(
				await courier
					.getByRole("link", { name: "Ligar para a loja" })
					.getAttribute("href"),
				"tel:+5511900000001",
			);
			assert.equal((await contacts())[0].status, "pendente");
		},
	);
	await screenshot(store, "01-loja-desktop");
	await screenshot(courier, "02-entregador-mobile");
	await check(
		"Ações principais do entregador têm área de toque de pelo menos 44px",
		async () => {
			for (const action of [
				courier.getByRole("link", { name: "Ligar para a loja" }),
				courier.getByRole("button", { name: "Já conversei", exact: true }),
				courier.getByRole("button", { name: /Ver todos os contatos/ }),
			]) {
				const bounds = await action.boundingBox();
				assert.ok(bounds && bounds.height >= 44 && bounds.width >= 44);
			}
		},
	);
	await audit(store, "Loja desktop");
	await audit(courier, "Entregador mobile");
	await check(
		"Cancelar confirmação mantém pendente e restaura foco",
		async () => {
			await courier
				.getByRole("button", { name: "Já conversei", exact: true })
				.click();
			await visible(courier.getByRole("dialog"));
			await audit(courier, "Confirmação mobile");
			await courier
				.getByRole("button", { name: "Ainda não", exact: true })
				.click();
			await eventually(async () =>
				assert.equal(
					await courier
						.getByRole("button", { name: "Já conversei", exact: true })
						.evaluate((node) => node === document.activeElement),
					true,
				),
			);
			assert.equal((await contacts())[0].status, "pendente");
		},
	);
	await check(
		"Falha mantém pendência; confirmação atualiza loja sem evento repetido",
		async () => {
			await control({ action: "fault", fault: "attendance" });
			await courier
				.getByRole("button", { name: "Já conversei", exact: true })
				.click();
			await courier
				.getByRole("button", { name: "Sim, já conversei", exact: true })
				.click();
			await visible(
				courier.getByText(
					"Não foi possível confirmar. O contato continua pendente.",
					{ exact: true },
				),
			);
			assert.equal((await contacts())[0].status, "pendente");
			await courier
				.getByRole("button", { name: "Sim, já conversei", exact: true })
				.click();
			await visible(
				courier.getByRole("heading", { name: "Tudo certo com este contato." }),
			);
			await visible(store.getByText("Conversa confirmada", { exact: true }));
			assert.equal((await contacts())[0].status, "atendida");
		},
	);
	await screenshot(courier, "03-conversa-confirmada");
	await check(
		"Consultar duplicidade preserva rascunho; reenvio consciente cria outro",
		async () => {
			await fill("DUP-1");
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await eventually(async () =>
				assert.equal(
					(await contacts()).filter((c) => c.reference === "DUP-1").length,
					1,
				),
			);
			await fill(
				"DUP-1",
				"Este texto precisa continuar no formulário ao consultar.",
			);
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await visible(store.getByRole("dialog"));
			await store
				.getByRole("button", { name: "Consultar contato", exact: false })
				.click();
			await visible(
				store.getByRole("heading", { name: "Referência DUP-1", exact: true }),
			);
			assert.equal(
				await store
					.getByLabel("O que o entregador precisa saber?", { exact: true })
					.inputValue(),
				"Este texto precisa continuar no formulário ao consultar.",
			);
			await store
				.getByRole("button", { name: "Fechar detalhe", exact: true })
				.click();
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await visible(store.getByRole("dialog"));
			await store
				.getByRole("button", { name: "Enviar novamente", exact: true })
				.click();
			await eventually(async () =>
				assert.equal(
					(await contacts()).filter((c) => c.reference === "DUP-1").length,
					2,
				),
			);
		},
	);
	await check(
		"Falha preserva formulário e resposta incerta recupera sem duplicação",
		async () => {
			await control({ action: "fault", fault: "create" });
			await fill("FALHA");
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await visible(store.getByText(/Não foi possível enviar\./));
			assert.equal(
				await store
					.getByLabel("Referência do pedido", { exact: true })
					.inputValue(),
				"FALHA",
			);
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await eventually(async () =>
				assert.equal(
					(await contacts()).filter((c) => c.reference === "FALHA").length,
					1,
				),
			);
			await control({ action: "fault", fault: "uncertain" });
			await fill("INCERTO");
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await visible(store.getByText(/Não recebemos a confirmação do envio/));
			await store
				.getByRole("button", { name: "Solicitar contato", exact: true })
				.click();
			await visible(store.getByText(/Solicitação registrada/));
			assert.equal(
				(await contacts()).filter((c) => c.reference === "INCERTO").length,
				1,
			);
		},
	);
	await check(
		"Pausa não apaga rascunho ou contatos e não afeta outra loja",
		async () => {
			await fill("RASCUNHO");
			await control({ action: "pause", storeId: "esquina" });
			await eventually(async () =>
				assert.equal(
					await store
						.getByRole("button", { name: "Solicitar contato", exact: true })
						.isDisabled(),
					true,
				),
			);
			assert.equal(
				await store
					.getByLabel("Referência do pedido", { exact: true })
					.inputValue(),
				"RASCUNHO",
			);
			assert.ok((await contacts()).length > 0);
			assert.equal((await create("OUTRA-LOJA", "central")).success, true);
			await control({ action: "pause", storeId: "esquina" });
		},
	);
	await check(
		"Tema, identidade e recortes não interferem entre apps",
		async () => {
			await store
				.getByRole("combobox", { name: "Aparência", exact: true })
				.selectOption("dark");
			assert.equal(
				await store
					.locator("html")
					.evaluate((n) => n.classList.contains("dark")),
				true,
			);
			assert.equal(
				await courier
					.locator("html")
					.evaluate((n) => n.classList.contains("dark")),
				false,
			);
			await store
				.getByRole("combobox", { name: "Loja", exact: true })
				.selectOption("central");
			await visible(
				store.getByRole("button", { name: /^Referência OUTRA-LOJA/ }),
			);
			assert.equal(
				await courier
					.getByRole("combobox", { name: "Entregador", exact: true })
					.inputValue(),
				"rafael",
			);
			await courier
				.getByRole("combobox", { name: "Entregador", exact: true })
				.selectOption("luana");
			await visible(
				courier.getByRole("heading", { name: "Referência OUTRA-LOJA" }),
			);
			await store
				.getByRole("combobox", { name: "Loja", exact: true })
				.selectOption("esquina");
			await courier
				.getByRole("combobox", { name: "Entregador", exact: true })
				.selectOption("rafael");
		},
	);
	await check(
		"Falha de consulta mantém leitura e distingue desatualização de vazio",
		async () => {
			await context.route("**/__prototype/api/contacts?**", (route) =>
				route.abort(),
			);
			await visible(
				store.getByText(
					"Mostrando a última consulta. Os contatos podem ter mudado.",
					{ exact: true },
				),
			);
			assert.ok(
				await store
					.getByRole("button", { name: /^Referência INCERTO/ })
					.count(),
			);
			await context.unroute("**/__prototype/api/contacts?**");
			await eventually(async () =>
				assert.equal(
					await store
						.getByRole("button", { name: "Solicitar contato", exact: true })
						.isEnabled(),
					true,
				),
			);
		},
	);
	await check(
		"Reset identifica sessão nova, limpa contatos e preserva tema e rascunho",
		async () => {
			await fill("RASCUNHO-RESET");
			await control({ action: "reset" });
			await visible(
				store.getByText("O cenário foi reiniciado.", { exact: true }),
			);
			await eventually(async () =>
				assert.equal(
					await store.getByRole("button", { name: /^Referência / }).count(),
					0,
				),
			);
			assert.equal(
				await store
					.getByLabel("Referência do pedido", { exact: true })
					.inputValue(),
				"RASCUNHO-RESET",
			);
			assert.equal(
				await store
					.getByRole("combobox", { name: "Aparência", exact: true })
					.inputValue(),
				"dark",
			);
			await courier
				.getByRole("button", { name: "Entendi", exact: true })
				.click();
			await store.getByRole("button", { name: "Entendi", exact: true }).click();
		},
	);
	await check(
		"Lista expande por gesto e botão, restaura foco e preserva leitura com contato novo",
		async () => {
			await control({ action: "seed" });
			await visible(
				courier.getByRole("heading", { name: "Referência 1042", exact: true }),
			);
			await courier
				.getByRole("button", { name: "Entendi", exact: true })
				.click();
			await store.getByRole("button", { name: "Entendi", exact: true }).click();
			await courier
				.getByRole("button", { name: /Ver todos os contatos/ })
				.click();
			const panel = courier.getByRole("dialog");
			await eventually(async () =>
				assert.equal(
					await panel.evaluate((node) => node.contains(document.activeElement)),
					true,
				),
			);
			await eventually(async () => {
				const bounds = await panel.boundingBox();
				assert.ok(bounds && Math.abs(bounds.y - 844 * 0.45) < 5);
			});
			const bounds = await panel.boundingBox();
			assert.ok(bounds);
			await courier.mouse.move(195, bounds.y + 17);
			await courier.mouse.down();
			await courier.mouse.move(195, 90, { steps: 12 });
			await courier.mouse.up();
			await eventually(async () =>
				assert.equal(await panel.getAttribute("data-expanded"), "true"),
			);
			await courier.keyboard.press("Escape");
			await panel.waitFor({ state: "hidden" });
			await eventually(async () =>
				assert.equal(
					await courier
						.getByRole("button", { name: /Ver todos os contatos/ })
						.evaluate((node) => node === document.activeElement),
					true,
				),
			);
			await courier
				.getByRole("button", { name: /Ver todos os contatos/ })
				.click();
			await courier
				.getByRole("button", { name: "Expandir lista", exact: true })
				.click();
			await eventually(async () => {
				const bounds = await panel.boundingBox();
				assert.ok(bounds && Math.abs(bounds.y - 844 * 0.1) < 5);
				const bottom = await panel
					.locator(".drawer-scroll")
					.evaluate((node) => node.getBoundingClientRect().bottom);
				assert.ok(bottom <= 845);
			});
			await visible(courier.getByRole("button", { name: /^Referência 1043/ }));
			await screenshot(courier, "04-lista-expandida", false);
			await audit(courier, "Lista expandida mobile");
			await courier.getByRole("button", { name: /^Referência 1043/ }).click();
			await visible(
				courier.getByRole("heading", { name: "Referência 1043", exact: true }),
			);
			await create("NOVA-LEITURA");
			await visible(courier.getByText(/novo contato na lista/));
			await visible(
				courier.getByRole("heading", { name: "Referência 1043", exact: true }),
			);
		},
	);
	await check(
		"Mesmo mock é visível em outro contexto do navegador",
		async () => {
			const independent = await browser.newContext();
			const page = await independent.newPage();
			await page.goto(`${BASE}/entregador.html`);
			await page
				.getByRole("combobox", { name: "Entregador", exact: true })
				.selectOption("rafael");
			await visible(
				page.getByRole("heading", { name: "Referência 1042", exact: true }),
			);
			await independent.close();
		},
	);
	await create(
		"R".repeat(40),
		"esquina",
		"Mensagem longa para testar leitura e adaptação. ".repeat(10).slice(0, 500),
	);
	await visible(
		store.getByRole("button", {
			name: new RegExp(`^Referência ${"R".repeat(40)}`),
		}),
	);
	for (const width of [1440, 1024, 390]) {
		await store.setViewportSize({ width, height: 1100 });
		const overflow = await store.evaluate(
			() => document.documentElement.scrollWidth > innerWidth,
		);
		report.layouts.push({ app: "store", width, overflow });
		assert.equal(overflow, false);
		await screenshot(store, `05-loja-${width}-escuro`);
	}
	await audit(store, "Loja mobile escuro");
	await courier
		.getByRole("combobox", { name: "Aparência", exact: true })
		.selectOption("dark");
	for (const width of [390, 360]) {
		await courier.setViewportSize({ width, height: 844 });
		const overflow = await courier.evaluate(
			() => document.documentElement.scrollWidth > innerWidth,
		);
		report.layouts.push({ app: "courier", width, overflow });
		assert.equal(overflow, false);
		await screenshot(courier, `06-entregador-${width}-escuro`);
	}
	await audit(courier, "Entregador mobile escuro");
	assert.deepEqual(report.errors, []);
	report.pass = true;
} catch (error) {
	report.pass = false;
	report.failure = error.stack;
	await screenshot(store, "falha-loja");
	await screenshot(courier, "falha-entregador");
	process.exitCode = 1;
} finally {
	await writeFile(
		path.join(OUTPUT, "report.json"),
		JSON.stringify(report, null, 2),
	);
	await browser.close();
}
console.log(
	JSON.stringify({
		checks: report.checks.length,
		audits: report.audits.length,
		layouts: report.layouts.length,
		pass: report.pass,
		failure: report.failure,
	}),
);
