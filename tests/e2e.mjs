import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = await import(process.env.CHAMA_PLAYWRIGHT_MODULE ?? "playwright");
const baseUrl = process.env.CHAMA_BASE_URL ?? "http://localhost:4173";
const output = process.env.CHAMA_EVIDENCE_DIR ?? "test-results";
const axePath = process.env.CHAMA_AXE_SCRIPT ?? fileURLToPath(new URL("../node_modules/axe-core/axe.min.js", import.meta.url));
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	headless: true,
	chromiumSandbox: true,
	channel: process.env.CHAMA_BROWSER_CHANNEL,
	args: process.env.CHAMA_RESOLVE_HOST ? [`--host-resolver-rules=MAP ${new URL(baseUrl).hostname} ${process.env.CHAMA_RESOLVE_HOST}`] : [],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
page.setDefaultTimeout(10000);
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const report = { url: baseUrl, date: new Date().toISOString(), audits: [], checks: [], status: "running" };

async function visible(locator) { await locator.waitFor({ state: "visible" }); }
async function check(name, assertion) { await assertion(); report.checks.push(name); console.log(`PASS ${name}`); }
async function screenshot(name) {
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: path.join(output, `${name}.png`), fullPage: true });
}
async function audit(name) {
	await page.addScriptTag({ path: axePath });
	const result = await page.evaluate(async () => {
		const scan = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
		return scan.violations.map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) }));
	});
	report.audits.push({ page: name, violations: result });
	assert.deepEqual(result, [], `Accessibility: ${name}: ${JSON.stringify(result)}`);
}
async function profile(name) {
	if (page.viewportSize().width <= 520) await page.getByRole("combobox", { name: "Alternar perfil", exact: true }).selectOption(name.toLocaleLowerCase("pt-BR"));
	else await page.getByRole("navigation", { name: "Alternar perfil" }).getByRole("link", { name, exact: true }).click();
}
async function fillRequest(reference, contactName = "Marina QA", phone = "(11) 90000-0001") {
	await page.getByLabel("Referência do pedido").fill(reference);
	await page.getByLabel("Seu nome").fill(contactName);
	await page.getByLabel("Telefone para retorno").fill(phone);
	await page.getByLabel("Como o entregador pode ajudar?").fill("Preciso combinar um ponto de referência para esta entrega.");
}

try {
	const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
	assert.equal(response.status(), 200);
	await visible(page.getByRole("heading", { level: 1 }));
	await screenshot("01-solicitante-desktop");
	await audit("solicitante desktop");
	await check("Validação local mantém dados e não cria contatos", async () => {
		await page.getByRole("button", { name: "Solicitar contato", exact: true }).click();
		await visible(page.getByText("Informe a referência do pedido.", { exact: true }));
		await page.getByLabel("Referência do pedido").fill("REFERENCIA-LIVRE-QA");
		await page.getByLabel("Telefone para retorno").fill("abc");
		await page.getByRole("button", { name: "Solicitar contato", exact: true }).click();
		await visible(page.getByText("Use apenas números, espaços e parênteses.", { exact: true }));
		assert.equal(await page.getByLabel("Referência do pedido").inputValue(), "REFERENCIA-LIVRE-QA");
		assert.equal(await page.locator(".recent-list li").count(), 0);
	});
	await check("Envio duplo produz um único registro e confirmação verdadeira", async () => {
		await fillRequest("REFERENCIA-LIVRE-QA");
		await page.getByRole("button", { name: "Solicitar contato", exact: true }).dblclick();
		await visible(page.getByRole("heading", { name: "Seu pedido de contato chegou ao entregador." }));
		assert.equal(await page.locator(".recent-list li").count(), 1);
		assert.equal((await page.locator(".receipt-summary").innerText()).includes("CH-0001"), true);
		assert.equal((await page.locator("main").innerText()).includes("(11) 90000-0000"), false);
	});
	await screenshot("02-envio-confirmado");
	await profile("Entregador");
	await visible(page.locator(".delivery-card"));
	await check("Entregador recebe a mesma referência, mensagem e telefone do solicitante", async () => {
		const content = await page.locator(".delivery-card").innerText();
		assert.ok(content.includes("REFERENCIA-LIVRE-QA"));
		assert.ok(content.includes("(11) 90000-0001"));
		assert.ok(content.includes("ponto de referência"));
		assert.ok(content.includes("Aguardando retorno"));
		assert.ok(!content.includes("(11) 90000-0000"));
	});
	await screenshot("03-entregador-desktop");
	await audit("entregador desktop");
	await check("Cancelar confirmação mantém pendente; ação humana confirma atendimento", async () => {
		await page.getByRole("button", { name: "Confirmar atendimento", exact: true }).click();
		await visible(page.getByRole("dialog"));
		assert.ok(await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))));
		await page.keyboard.press("Escape");
 await page.getByRole("dialog").waitFor({ state: "hidden" });
		await visible(page.getByText("Aguardando retorno", { exact: true }).last());
		await page.getByRole("button", { name: "Confirmar atendimento", exact: true }).click();
		await page.getByRole("button", { name: "Sim, contato realizado" }).click();
		await visible(page.locator(".confirmed-note"));
	});
	await profile("Admin");
	await visible(page.locator(".contacts-table tbody tr"));
	await screenshot("04-admin-desktop");
	await audit("admin desktop");
	await check("Admin reflete atendimento e filtros não removem registros", async () => {
		assert.equal(await page.locator(".contacts-table tbody tr").count(), 1);
		assert.ok((await page.locator(".contacts-table tbody").innerText()).includes("Atendida"));
		await page.getByRole("button", { name: "Aguardando retorno", exact: true }).click();
		await visible(page.getByRole("heading", { name: "Nenhum contato encontrado." }));
		await page.getByRole("button", { name: "Limpar filtros", exact: true }).click();
		await visible(page.locator(".contacts-table tbody tr"));
		await page.getByRole("textbox", { name: "Buscar contatos" }).fill("referencia-livre");
		await visible(page.locator(".contacts-table tbody tr"));
		assert.ok(page.url().includes("busca="));
		await page.getByRole("button", { name: "Ver detalhes de REFERENCIA-LIVRE-QA" }).click();
		const details = await page.getByRole("dialog").innerText();
		assert.ok(details.includes("(11) 90000-0000"));
		assert.ok(details.includes("(11) 90000-0001"));
		await audit("detalhes administrativos");
		await page.keyboard.press("Escape");
 await page.getByRole("dialog").waitFor({ state: "hidden" });
	});
	await check("Configuração salva, pausa novos contatos e preserva os anteriores", async () => {
		await page.getByRole("link", { name: "Configurar operação" }).click();
		await page.getByLabel("Nome da loja").fill("Loja Aurora");
		await page.getByLabel("Nome do entregador").fill("Joana Souza");
		await page.getByLabel("Telefone interno", { exact: true }).fill("(21) 90000-0000");
		await page.getByRole("switch", { name: "Receber novos contatos" }).uncheck();
		await page.getByRole("button", { name: "Salvar alterações" }).click();
		await visible(page.getByText("Alterações salvas nesta sessão.", { exact: true }));
		await screenshot("05-configuracoes-desktop");
		await audit("configurações desktop");
		await profile("Solicitante");
		assert.equal(await page.getByRole("button", { name: "Solicitar contato", exact: true }).isDisabled(), true);
		assert.equal(await page.locator(".recent-list li").count(), 1);
	});
	await check("Retomada permite novo contato com o novo contexto e preserva o histórico", async () => {
		await profile("Admin");
		await page.getByRole("link", { name: "Configurar operação" }).click();
		await page.getByRole("switch", { name: "Receber novos contatos" }).check();
		await page.getByRole("button", { name: "Salvar alterações" }).click();
		await visible(page.getByText("Alterações salvas nesta sessão.", { exact: true }));
		await profile("Solicitante");
		await fillRequest("NOVO-CONTEXTO-QA", "", "(21) 90000-0002");
		await page.getByRole("button", { name: "Solicitar contato", exact: true }).click();
		await visible(page.getByRole("heading", { name: "Seu pedido de contato chegou ao entregador." }));
		assert.equal(await page.locator(".recent-list li").count(), 2);
		await profile("Admin");
		await page.getByRole("button", { name: "Ver detalhes de NOVO-CONTEXTO-QA" }).click();
		const details = await page.getByRole("dialog").innerText();
		assert.ok(details.includes("Joana Souza"));
		assert.ok(details.includes("Loja Aurora"));
		assert.ok(details.includes("(21) 90000-0000"));
		await page.keyboard.press("Escape");
 await page.getByRole("dialog").waitFor({ state: "hidden" });
	});
	await check("Desktop e celular não têm transbordamento horizontal", async () => {
		for (const width of [1440, 1024, 768, 390, 360]) {
			await page.setViewportSize({ width, height: 900 });
 await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
			assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `overflow ${width}`);
		}
	});
	await page.setViewportSize({ width: 390, height: 844 });
	await screenshot("06-admin-mobile");
	await audit("admin mobile");
	await profile("Solicitante");
	await screenshot("07-solicitante-mobile");
	await audit("solicitante mobile");
	await profile("Entregador");
	await screenshot("08-entregador-mobile");
	await audit("entregador mobile");
	await check("Reiniciar exige confirmação, esvazia registros e restaura configurações", async () => {
		await profile("Admin");
		await page.getByRole("link", { name: "Configurações", exact: true }).click();
		await page.getByRole("button", { name: "Reiniciar demonstração" }).click();
		await page.getByRole("button", { name: "Manter os dados" }).click();
		await page.getByRole("button", { name: "Reiniciar demonstração" }).click();
		await page.getByRole("button", { name: "Sim, reiniciar" }).click();
		assert.equal(await page.getByLabel("Nome da loja").inputValue(), "Loja da Esquina");
		await profile("Entregador");
		await visible(page.getByRole("heading", { name: "Nenhuma solicitação recebida." }));
	});
	await check("Recarregar inicia uma nova sessão sem persistência", async () => {
		await profile("Solicitante");
		await fillRequest("RELOAD-QA");
		await page.getByRole("button", { name: "Solicitar contato", exact: true }).click();
		await visible(page.locator(".receipt"));
		await page.reload({ waitUntil: "networkidle" });
		assert.equal(await page.locator(".recent-list li").count(), 0);
		await visible(page.getByRole("heading", { name: "Sua primeira conversa começa acima." }));
	});
	assert.deepEqual(errors, []);
	report.status = "passed";
} catch (error) {
	report.status = "failed";
	report.error = error.stack;
	await screenshot("failure");
	throw error;
} finally {
	report.browserErrors = errors;
	await writeFile(path.join(output, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
	await browser.close();
}
