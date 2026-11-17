import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const cdp = process.env.CHAMA_QA_CDP;
const apiOrigin = process.env.CHAMA_QA_API_ORIGIN;
if (
	!cdp ||
	!apiOrigin ||
	!["127.0.0.1", "localhost"].includes(new URL(apiOrigin).hostname)
)
	throw new Error(
		"B11 QA requires its own loopback API and sandboxed browser.",
	);
const port = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49620);
const output = process.env.CHAMA_QA_OUTPUT ?? "output/b11/browser";
await mkdir(output, { recursive: true });
const browser = await chromium.connectOverCDP(cdp, { noDefaults: true });
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	reducedMotion: "reduce",
	locale: "pt-BR",
});
const errors = [],
	checks = [];
context.on("page", (page) =>
	page.on("pageerror", (error) => errors.push(error.message)),
);
const api = async (path, input) => {
	const response = await fetch(`${apiOrigin}/api${path}`, {
		method: input === undefined ? "GET" : "POST",
		headers: { "X-Chama-Protocol": "2", "Content-Type": "application/json" },
		body: input === undefined ? undefined : JSON.stringify(input),
	});
	assert.ok(
		response.ok,
		`${path}: ${response.status} ${await response.clone().text()}`,
	);
	return response.json();
};
const current = async (id) =>
	(await api("/contacts")).contacts.find((row) => row.id === id);
const check = async (name, run) => {
	await run();
	checks.push(name);
	console.log(`PASS ${name}`);
};
let loja, courier, admin, a, b;
async function openDrawer(swipe = false) {
	const slider = courier.getByRole("slider").first();
	if (swipe) {
		const knob = await slider.boundingBox(),
			track = await courier.locator(".stc-track").first().boundingBox();
		assert.ok(knob && track);
		await courier.mouse.move(knob.x + knob.width / 2, knob.y + knob.height / 2);
		await courier.mouse.down();
		await courier.mouse.move(
			track.x + track.width - 24,
			knob.y + knob.height / 2,
			{ steps: 12 },
		);
		await courier.mouse.up();
	} else await slider.press("Enter");
	await expect(courier.getByRole("dialog")).toBeVisible();
}
async function record(outcome, comment = "") {
	await openDrawer();
	await courier
		.getByRole("combobox", { name: /Resultado do contato/ })
		.selectOption(outcome);
	await courier.getByLabel(/^Comentário/).fill(comment);
	await courier.getByRole("button", { name: "Registrar", exact: true }).click();
	await expect(courier.getByRole("dialog")).toHaveCount(0);
}
async function choose(reference) {
	const heading = courier.getByRole("heading", {
		name: new RegExp(`Pedido\\s+${reference}$`),
	});
	if (!(await heading.count()))
		await courier
			.getByRole("button")
			.filter({ hasText: `Pedido ${reference}` })
			.first()
			.click();
	await expect(heading).toBeVisible();
}
try {
	const before = await api("/contacts");
	await api("/demo/reset", { sessionId: before.sessionId, mode: "empty" });
	[loja, courier, admin] = await Promise.all([
		context.newPage(),
		context.newPage(),
		context.newPage(),
	]);
	await courier.setViewportSize({ width: 390, height: 844 });
	await Promise.all([
		loja.goto(`http://127.0.0.1:${port}`),
		courier.goto(`http://127.0.0.1:${port + 1}`),
		admin.goto(`http://127.0.0.1:${port + 2}/contatos?period=all`),
	]);
	await expect(
		courier.getByRole("heading", { name: "Por aqui, tudo em dia." }),
	).toBeVisible();
	const session = (await api("/contacts")).sessionId;
	const create = async (reference) =>
		(
			await api("/contacts", {
				sessionId: session,
				storeId: "esquina",
				operationId: crypto.randomUUID(),
				data: {
					reference,
					message: "Precisamos combinar a entrada lateral.",
					phone: "11900000001",
					contactName: "Ana",
				},
			})
		).contact;
	a = await create("B11-A");
	b = await create("B11-B");
	await choose(a.reference);
	await check(
		"deslizar só abre; seleção e comentário de Outro são obrigatórios; cancelar preserva o estado e o foco",
		async () => {
			await openDrawer(true);
			assert.equal((await current(a.id)).version, 0);
			await courier
				.getByRole("button", { name: "Registrar", exact: true })
				.click();
			await expect(courier.getByText("Escolha um resultado.")).toBeVisible();
			await courier
				.getByRole("combobox", { name: /Resultado do contato/ })
				.selectOption("other");
			await courier.getByLabel(/^Comentário/).fill("   ");
			await courier
				.getByRole("button", { name: "Registrar", exact: true })
				.click();
			await expect(courier.getByText("Explique o outro motivo.")).toBeVisible();
			await courier.screenshot({
				path: `${output}/courier-drawer-mobile.png`,
				fullPage: false,
			});
			const violations = (
				await new AxeBuilder({ page: courier })
					.withTags(["wcag2a", "wcag2aa"])
					.analyze()
			).violations.filter((violation) =>
				["critical", "serious"].includes(violation.impact),
			);
			assert.deepEqual(
				violations.map((v) => ({
					id: v.id,
					nodes: v.nodes.map((n) => n.target),
				})),
				[],
			);
			await courier
				.getByRole("button", { name: "Voltar", exact: true })
				.click();
			assert.equal((await current(a.id)).version, 0);
			await expect(courier.getByRole("slider").first()).toBeFocused();
		},
	);
	await check(
		"falha preserva campos; consulta estado antes de nova tentativa; pendência avança para o próximo contato",
		async () => {
			let reject = true;
			await courier.route("**/api/contacts/*/returns", async (route) => {
				if (reject) {
					reject = false;
					await route.fulfill({
						status: 503,
						contentType: "application/json",
						body: JSON.stringify({
							code: "unavailable",
							message: "Falha temporária de QA",
						}),
					});
				} else await route.continue();
			});
			await openDrawer();
			await courier
				.getByRole("combobox", { name: /Resultado do contato/ })
				.selectOption("no_answer");
			await courier
				.getByLabel(/^Comentário/)
				.fill("Tentei retornar duas vezes.");
			await courier
				.getByRole("button", { name: "Registrar", exact: true })
				.click();
			await expect(courier.getByText(/O estado foi consultado/)).toBeVisible();
			await expect(courier.getByLabel(/^Comentário/)).toHaveValue(
				"Tentei retornar duas vezes.",
			);
			assert.equal((await current(a.id)).version, 0);
			await courier
				.getByRole("button", { name: "Registrar", exact: true })
				.click();
			await expect(courier.getByRole("dialog")).toHaveCount(0);
			await expect(
				courier.getByRole("heading", { name: /Pedido\s+B11-B$/ }),
			).toBeVisible();
			assert.equal((await current(a.id)).status, "pending");
			assert.equal(
				(await current(a.id)).events.at(-1).comment,
				"Tentei retornar duas vezes.",
			);
			await courier.unroute("**/api/contacts/*/returns");
		},
	);
	await check(
		"conflito de outra aba mantém o rascunho e exige revisar o histórico",
		async () => {
			await openDrawer();
			await courier
				.getByRole("combobox", { name: /Resultado do contato/ })
				.selectOption("wrong_courier");
			await courier
				.getByLabel(/^Comentário/)
				.fill("Preciso conferir o vínculo.");
			await api(`/contacts/${b.id}/returns`, {
				sessionId: session,
				courierId: b.courierId,
				expectedVersion: 0,
				operationId: "another-tab",
				outcome: "no_answer",
				comment: "Registro de outra aba",
			});
			await courier
				.getByRole("button", { name: "Registrar", exact: true })
				.click();
			await expect(courier.getByText(/Este contato mudou/)).toBeVisible();
			await expect(
				courier.getByRole("button", { name: "Registrar", exact: true }),
			).toBeDisabled();
			await expect(courier.getByLabel(/^Comentário/)).toHaveValue(
				"Preciso conferir o vínculo.",
			);
			await courier
				.getByRole("button", { name: "Voltar", exact: true })
				.click();
			await record("wrong_courier", "Conferir com a operação.");
			await expect(
				admin.getByText("Responsabilidade a conferir"),
			).toBeVisible();
		},
	);
	await check(
		"aviso de encerramento preserva o formulário e o foco da Loja; detalhe permite contestar",
		async () => {
			await loja
				.getByRole("textbox", { name: "Referência do pedido", exact: true })
				.fill("RASCUNHO-B11");
			await loja
				.getByRole("textbox", { name: "O que precisa combinar?", exact: true })
				.fill("Preservar esta nova solicitação.");
			await loja
				.getByRole("textbox", { name: "O que precisa combinar?", exact: true })
				.focus();
			await choose(a.reference);
			await record("contact_made", "Conversei com a Ana.");
			await expect(
				loja.getByText("Pedido B11-A · Retorno informado"),
			).toBeVisible();
			await expect(
				loja.getByRole("textbox", {
					name: "Referência do pedido",
					exact: true,
				}),
			).toHaveValue("RASCUNHO-B11");
			await expect(
				loja.getByRole("textbox", {
					name: "O que precisa combinar?",
					exact: true,
				}),
			).toBeFocused();
			await loja
				.getByRole("button", { name: "Ver contato", exact: true })
				.click();
			await expect(loja.getByRole("dialog")).toContainText(
				"Conversei com a Ana.",
			);
			await loja
				.getByRole("button", { name: "Contestar encerramento" })
				.click();
			await loja.getByLabel("Motivo", { exact: false }).selectOption("other");
			await loja
				.getByRole("button", { name: "Reabrir contato", exact: true })
				.click();
			await expect(loja.getByText("Explique o outro motivo.")).toBeVisible();
			await loja
				.getByLabel("Motivo", { exact: false })
				.selectOption("not_received");
			await loja.getByLabel(/^Observação/).fill("Ainda não conversamos.");
			await loja
				.getByRole("button", { name: "Reabrir contato", exact: true })
				.click();
			await expect(loja.getByRole("dialog")).toContainText(
				"Aguardando retorno",
			);
			assert.equal((await current(a.id)).createdAt, a.createdAt);
			assert.equal((await current(a.id)).status, "pending");
			await loja.screenshot({
				path: `${output}/store-reopened-desktop.png`,
				fullPage: true,
			});
			await loja.getByRole("button", { name: "Fechar", exact: true }).click();
		},
	);
	await check(
		"dispensa tem estado e indicador próprios; nova finalização continua no filtro de reabertura",
		async () => {
			await choose(a.reference);
			await record("no_longer_needed", "Loja informou que não precisa mais.");
			await admin.goto(`http://127.0.0.1:${port + 2}`);
			await expect(
				admin.getByTestId("period-dismissed").locator(".sr-only"),
			).toHaveText("1");
			await expect(
				admin.getByTestId("period-confirmed").locator(".sr-only"),
			).toHaveText("0");
			await admin.screenshot({
				path: `${output}/admin-dismissed-desktop.png`,
				fullPage: true,
			});
			await admin.goto(
				`http://127.0.0.1:${port + 2}/contatos?period=all&reopened=yes&status=dismissed`,
			);
			await expect(
				admin.getByRole("row").filter({ hasText: a.reference }),
			).toContainText("Teve reabertura");
			await expect(
				admin.getByRole("row").filter({ hasText: b.reference }),
			).toHaveCount(0);
			await loja
				.getByRole("button", { name: "Ver contato", exact: true })
				.click();
			await loja
				.getByRole("button", { name: "Contestar encerramento" })
				.click();
			await loja
				.getByLabel("Motivo", { exact: false })
				.selectOption("not_dismissed");
			await loja
				.getByRole("button", { name: "Reabrir contato", exact: true })
				.click();
			await expect(loja.getByRole("dialog")).toContainText(
				"Não solicitei a dispensa do retorno",
			);
			await loja.getByRole("button", { name: "Fechar", exact: true }).click();
			await choose(a.reference);
			await record("contact_made", "Agora conseguimos conversar.");
			await admin.goto(
				`http://127.0.0.1:${port + 2}/contatos?period=all&reopened=yes&status=attended`,
			);
			await expect(
				admin.getByRole("row").filter({ hasText: a.reference }),
			).toContainText("Teve reabertura");
		},
	);
	await check(
		"contestação em outra aba não apaga o rascunho nem atualiza sua versão silenciosamente",
		async () => {
			await loja.goto(`http://127.0.0.1:${port}/contatos`);
			await loja
				.getByRole("button", { name: `Ver pedido ${a.reference}`, exact: true })
				.click();
			await loja
				.getByRole("button", { name: "Contestar encerramento" })
				.click();
			await loja
				.getByRole("combobox", { name: /Motivo/ })
				.selectOption("not_received");
			await loja
				.getByLabel(/^Observação/)
				.fill("Rascunho da minha contestação.");
			const closed = await current(a.id);
			await api(`/contacts/${a.id}/reopen`, {
				sessionId: session,
				storeId: a.storeId,
				expectedVersion: closed.version,
				operationId: "other-store-tab",
				reason: "not_received",
				comment: "Contestação de outra aba.",
			});
			await expect(loja.getByRole("dialog")).toContainText(
				"Contestação de outra aba.",
			);
			await expect(loja.getByLabel(/^Observação/)).toHaveValue(
				"Rascunho da minha contestação.",
			);
			await loja
				.getByRole("button", { name: "Reabrir contato", exact: true })
				.click();
			await expect(loja.getByText(/Este contato mudou/)).toBeVisible();
			await expect(
				loja.getByRole("button", { name: "Reabrir contato", exact: true }),
			).toBeDisabled();
			await loja.getByRole("button", { name: "Voltar", exact: true }).click();
			await loja.getByRole("button", { name: "Fechar", exact: true }).click();
			const pending = await current(a.id);
			await api(`/contacts/${a.id}/returns`, {
				sessionId: session,
				courierId: a.courierId,
				expectedVersion: pending.version,
				operationId: "after-review",
				outcome: "contact_made",
				comment: "Conversa registrada após revisar o histórico.",
			});
		},
	);
	await check(
		"única pendência permanece em foco; resposta perdida recupera a gravação e finaliza sem duplicar",
		async () => {
			await choose(b.reference);
			await record("phone_problem", "Número ocupado.");
			await expect(
				courier.getByRole("heading", { name: /Pedido\s+B11-B$/ }),
			).toBeVisible();
			await expect(
				courier.getByText("Problema com o telefone", { exact: false }).first(),
			).toBeVisible();
			const version = (await current(b.id)).version;
			await courier.route("**/api/contacts/*/returns", async (route) => {
				await route.fetch();
				await route.abort("failed");
			});
			await record("no_longer_needed", "Dispensa informada pela Loja.");
			await expect(
				courier.getByRole("heading", { name: "Por aqui, tudo em dia." }),
			).toBeVisible();
			assert.equal((await current(b.id)).version, version + 1);
			assert.equal((await current(b.id)).status, "dismissed");
			await courier.unroute("**/api/contacts/*/returns");
			await courier.screenshot({
				path: `${output}/courier-final-mobile.png`,
				fullPage: true,
			});
		},
	);
	assert.deepEqual(errors, []);
} finally {
	await writeFile(
		`${output}/results.json`,
		JSON.stringify({ checks, errors }, null, 2),
	);
	await context.close();
	await browser.close();
}
