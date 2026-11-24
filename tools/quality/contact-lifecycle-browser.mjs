import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

// Run with node --import tsx. This suite owns a fresh API and a controllable clock;
// it must never use the public operation or advance another process's clock.
const apiOrigin = process.env.CHAMA_QA_API_ORIGIN;
const cdp = process.env.CHAMA_QA_CDP;
if (
	!cdp ||
	!apiOrigin ||
	process.env.CHAMA_QA_OWN_API !== "true" ||
	new URL(apiOrigin).hostname !== "127.0.0.1"
)
	throw new Error(
		"Requires an explicitly owned loopback API and sandboxed browser.",
	);
const { ContactStore } = await import("../../packages/mock/src/store.ts");
const { createContactServer } = await import("../../apps/api/src/server.ts");
let now = Date.now();
const app = createContactServer({
	store: new ContactStore([], Infinity, () => now),
	now: () => now,
	allowedOrigins: [49620, 49621, 49622, 49623].map(
		(p) => `http://127.0.0.1:${p}`,
	),
});
await new Promise((resolve, reject) => {
	app.server.once("error", reject);
	app.server.listen(Number(new URL(apiOrigin).port), "127.0.0.1", resolve);
});
const port = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49620);
const output = process.env.CHAMA_QA_OUTPUT ?? "output/store-review/browser";
await mkdir(output, { recursive: true });
const browser = await chromium.connectOverCDP(cdp, {
	noDefaults: true,
	isLocal: true,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	reducedMotion: "reduce",
	locale: "pt-BR",
	acceptDownloads: true,
});
const errors = [],
	checks = [];
context.on("page", (page) => {
	page.setDefaultTimeout(12000);
	page.on("pageerror", (e) => errors.push(e.message));
});
const api = async (path, input) => {
	const response = await fetch(`${apiOrigin}/api${path}`, {
		method: input === undefined ? "GET" : "POST",
		headers: { "X-Chama-Protocol": "3", "Content-Type": "application/json" },
		body: input === undefined ? undefined : JSON.stringify(input),
	});
	assert.ok(
		response.ok,
		`${path}: ${response.status} ${await response.clone().text()}`,
	);
	return response.json();
};
const current = async (id) =>
	(await api("/contacts")).contacts.find((c) => c.id === id);
const check = async (name, run) => {
	await run();
	checks.push(name);
	console.log(`PASS ${name}`);
};
let loja, courier, admin, docs;
const saved = async (id, status) =>
	expect.poll(async () => (await current(id)).status).toBe(status);
const decisionInput = (
	contact,
	operationId,
	comment = "Ainda preciso de retorno",
) => ({
	storeId: contact.storeId,
	sessionId: contact.operationSessionId,
	expectedVersion: contact.version,
	operationId,
	comment,
});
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
async function track(id) {
	await loja.goto(`http://127.0.0.1:${port}/`);
	const c = await current(id);
	const selected = loja.getByRole("heading", {
		name: `Pedido ${c.reference}`,
		exact: true,
	});
	const open = loja.getByRole("button", {
		name: new RegExp(`Acompanhar pedido ${c.reference}$`),
	});
	await expect(selected.or(open).first()).toBeVisible();
	if (!(await selected.count())) await open.click();
	await expect(selected).toBeVisible();
}
async function confirmGesture(drag = false) {
	const slider = courier.getByRole("slider").first();
	if (!drag) {
		await slider.press("Enter");
		return;
	}
	const knob = await slider.boundingBox(),
		track = await courier.locator(".stc-track").first().boundingBox();
	assert.ok(knob && track);
	await courier.mouse.move(knob.x + knob.width / 2, knob.y + knob.height / 2);
	await courier.mouse.down();
	await courier.mouse.move(
		track.x + track.width - 24,
		knob.y + knob.height / 2,
		{ steps: 14 },
	);
	await courier.mouse.up();
}
try {
	[loja, courier, admin, docs] = await Promise.all(
		Array.from({ length: 4 }, () => context.newPage()),
	);
	await courier.setViewportSize({ width: 390, height: 844 });
	await Promise.all([
		loja.goto(`http://127.0.0.1:${port}`),
		courier.goto(`http://127.0.0.1:${port + 1}`),
		admin.goto(`http://127.0.0.1:${port + 2}/contatos?period=all`),
		docs.goto(
			`http://127.0.0.1:${port + 3}/product/backlog/registro-retorno-contestacao`,
		),
	]);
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
	const a = await create("LOJA-A"),
		b = await create("LOJA-B");
	await check(
		"deslize direto salva sem drawer, aguarda Loja e avança para outra pendência",
		async () => {
			await choose(a.reference);
			await confirmGesture(true);
			await saved(a.id, "awaiting_store");
			await expect(courier.getByRole("dialog")).toHaveCount(0);
			await expect(
				courier.getByRole("heading", { name: /Pedido\s+LOJA-B$/ }),
			).toBeVisible();
			assert.equal(
				(await current(a.id)).events.filter(
					(e) => e.kind === "courier_confirmed",
				).length,
				1,
			);
			await expect(
				admin.getByRole("row").filter({ hasText: a.reference }),
			).toContainText(/Aguardando loja/i);
		},
	);
	await check(
		"detalhe da Loja organiza a consulta com participantes e histórico visíveis",
		async () => {
			await loja.goto(
				`http://127.0.0.1:${port}/contatos?search=${a.reference}`,
			);
			const opener = loja.getByRole("button", {
				name: new RegExp(`Ver pedido ${a.reference}`),
			});
			await opener.click();
			const detail = loja.getByRole("dialog", {
				name: `Pedido ${a.reference}`,
				exact: true,
			});
			await expect(
				detail.getByRole("heading", { name: `Pedido ${a.reference}` }),
			).toBeFocused();
			await expect(detail.getByText(a.message)).toBeVisible();
			await expect(detail.getByRole("slider")).toHaveCount(0);
			await expect(detail.getByRole("textbox")).toHaveCount(0);
			await expect(
				detail.getByRole("button", { name: "Reabrir solicitação" }),
			).toHaveCount(0);
			await expect(detail.getByText(/Encerramento automático em/)).toHaveCount(
				1,
			);
			await expect(
				detail.getByRole("button", { name: "Copiar pedido" }),
			).toBeVisible();
			const history = detail.getByRole("region", {
				name: "Histórico do contato",
			});
			const participants = detail.getByRole("complementary", {
				name: "Participantes",
			});
			await expect(participants).toBeVisible();
			await expect(history.locator("li")).toHaveCount(2);
			await expect(history.locator("li").last()).toContainText(
				"Retorno informado pelo entregador",
			);
			await expect(
				participants.getByRole("button", {
					name: "Copiar telefone para retorno",
				}),
			).toBeVisible();
			await loja.bringToFront();
			await loja.screenshot({ path: `${output}/loja-detail-desktop.png` });
			await loja.keyboard.press("Escape");
			await expect(opener).toBeFocused();
			await loja.setViewportSize({ width: 390, height: 844 });
			await opener.click();
			await expect(detail).toBeVisible();
			await loja.screenshot({ path: `${output}/loja-detail-mobile.png` });
			await expect(participants).toBeVisible();
			await expect(
				history.getByRole("heading", { name: "Histórico do contato" }),
			).toBeVisible();
			assert.ok(
				await detail.evaluate((node) => node.scrollWidth <= node.clientWidth),
			);
			const accessibility = await new AxeBuilder({ page: loja })
				.withTags(["wcag2a", "wcag2aa"])
				.analyze();
			assert.deepEqual(
				accessibility.violations.map((violation) => violation.id),
				[],
			);
			await loja.keyboard.press("Escape");
			await expect(detail).toHaveCount(0);
			await expect(opener).toBeFocused();
			await loja.setViewportSize({ width: 1440, height: 1000 });
		},
	);
	await check(
		"Loja finaliza pelo deslize sem descrição e Admin identifica aceite manual",
		async () => {
			await track(a.id);
			const description = loja.getByLabel(
				"Descrição da finalização (opcional)",
			);
			const rail = loja.locator(".stc-track");
			const reopen = loja.getByRole("button", {
				name: "Reabrir solicitação",
				exact: true,
			});
			const reopenHeight = await reopen.evaluate(
				(button) => getComputedStyle(button).height,
			);
			const reopenRadius = await reopen.evaluate(
				(button) => getComputedStyle(button).borderTopLeftRadius,
			);
			await expect(description).toHaveValue("");
			await expect(description).toHaveAttribute("maxlength", "500");
			await expect(loja.getByText("0/500", { exact: true })).toBeVisible();
			await description.fill("a".repeat(501));
			await expect(description).toHaveValue("a".repeat(500));
			await expect(loja.getByText("500/500", { exact: true })).toBeVisible();
			await description.clear();
			const activity = loja
				.locator("details")
				.filter({ hasText: "Atividade do contato" });
			const summary = activity.locator("summary");
			const participants = activity.getByRole("region", {
				name: "Sua loja e o entregador",
			});
			await expect(participants).toBeHidden();
			await summary.press("Enter");
			await expect(participants).toBeVisible();
			await expect(activity.locator("li").last()).toContainText(
				"Retorno informado pelo entregador",
			);
			await summary.press("Space");
			await expect(participants).toBeHidden();
			await loja.bringToFront();
			await loja.screenshot({
				path: `${output}/loja-awaiting-desktop.png`,
				fullPage: true,
			});
			for (const width of [320, 360, 390, 1440]) {
				await loja.setViewportSize({ width, height: 844 });
				for (const part of [rail, loja.getByRole("slider")]) {
					assert.ok(
						await part.evaluate((node) => {
							const style = getComputedStyle(node);
							return (
								parseFloat(style.borderTopLeftRadius) >= node.clientHeight / 2
							);
						}),
					);
				}
				const [fieldBox, railBox, reopenBox] = await Promise.all([
					description.boundingBox(),
					rail.boundingBox(),
					reopen.boundingBox(),
				]);
				assert.ok(fieldBox && railBox && reopenBox);
				assert.equal(railBox.width, fieldBox.width);
				assert.equal(railBox.x, fieldBox.x);
				assert.ok(railBox.y - (fieldBox.y + fieldBox.height) >= 24);
				assert.equal(
					reopenBox.x + reopenBox.width,
					fieldBox.x + fieldBox.width,
				);
				assert.ok(reopenBox.y < fieldBox.y);
				assert.ok(
					await loja.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
				);
			}
			await loja.setViewportSize({ width: 1440, height: 1000 });
			await loja.getByRole("slider").press("Enter");
			await saved(a.id, "closed");
			await expect(loja.getByRole("slider")).toHaveCount(0);
			await expect(reopen).toHaveCSS("height", reopenHeight);
			await expect(reopen).toHaveCSS("border-top-left-radius", reopenRadius);
			assert.equal((await current(a.id)).closureKind, "store_confirmed");
			await expect(
				courier.locator(".conversation-item").filter({ hasText: a.reference }),
			).not.toContainText("Retorno informado");
			await expect(
				courier.locator(".conversation-item").filter({ hasText: a.reference }),
			).not.toContainText("Confirmado");
			await expect(
				admin.getByRole("row").filter({ hasText: a.reference }),
			).toContainText("Encerrada");
			await expect(
				admin
					.getByRole("row")
					.filter({ hasText: a.reference })
					.getByTitle("Finalizada pela Loja", { exact: true }),
			).toBeVisible();
		},
	);
	await check(
		"reabertura exige texto, conserva ID e histórico e volta à fila",
		async () => {
			await loja
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await expect(
				loja.getByRole("dialog", { name: "Reabrir solicitação" }),
			).toBeVisible();
			await loja.getByLabel("O que ainda precisa resolver?").fill("   ");
			await loja
				.getByRole("dialog", { name: "Reabrir solicitação" })
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await expect(
				loja.getByText("Descreva por que você precisa desta alteração.", {
					exact: true,
				}),
			).toBeVisible();
			await loja
				.getByLabel("O que ainda precisa resolver?")
				.fill("Ainda preciso combinar o portão lateral.");
			await loja.setViewportSize({ width: 390, height: 844 });
			await loja.screenshot({
				path: `${output}/loja-reopen-mobile.png`,
				fullPage: true,
			});
			await loja
				.getByRole("dialog", { name: "Reabrir solicitação" })
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await saved(a.id, "pending");
			assert.equal((await current(a.id)).createdAt, a.createdAt);
			assert.equal((await current(a.id)).events.at(-1).kind, "reopened");
			await choose(a.reference);
			await expect(courier.locator(".contact-history-summary")).toHaveCount(0);
			await expect(
				courier.getByText("Ainda preciso combinar o portão lateral."),
			).not.toBeVisible();
			await courier
				.getByRole("article", {
					name: `Contato do pedido ${a.reference}`,
					exact: true,
				})
				.getByText("Histórico do contato", { exact: true })
				.click();
			await expect(
				courier.getByText("Ainda preciso combinar o portão lateral.").first(),
			).toBeVisible();
			await courier.screenshot({
				path: `${output}/courier-direct-mobile.png`,
				fullPage: true,
			});
		},
	);
	await check(
		"dispensa antecipada é da Loja, exige descrição e não registra conversa",
		async () => {
			await track(b.id);
			await loja
				.getByRole("button", {
					name: "Não preciso mais do retorno",
					exact: true,
				})
				.click();
			await expect(
				loja.getByRole("dialog", { name: "Dispensar retorno" }),
			).toBeVisible();
			await expect(loja.getByLabel("Descrição *")).toHaveAttribute(
				"placeholder",
				/Já falei/,
			);
			await loja.getByRole("button", { name: "Voltar", exact: true }).click();
			await expect(loja.getByRole("dialog")).toHaveCount(0);
			await expect(
				loja.getByRole("button", {
					name: "Não preciso mais do retorno",
					exact: true,
				}),
			).toBeFocused();
			await loja
				.getByRole("button", {
					name: "Não preciso mais do retorno",
					exact: true,
				})
				.click();
			await loja.screenshot({
				path: `${output}/loja-dismiss-mobile.png`,
				fullPage: true,
			});
			await loja
				.getByRole("button", { name: "Dispensar retorno", exact: true })
				.click();
			await expect(
				loja.getByText("Descreva por que você precisa desta alteração.", {
					exact: true,
				}),
			).toBeVisible();
			await loja
				.getByLabel("Descrição *")
				.fill("O cliente já retirou o pedido.");
			await loja
				.getByRole("button", { name: "Dispensar retorno", exact: true })
				.click();
			await saved(b.id, "closed");
			assert.equal((await current(b.id)).closureKind, "store_dismissed");
			assert.equal((await current(b.id)).courierConfirmedAt, null);
		},
	);
	await check(
		"resposta perdida da Loja consulta o estado sem duplicar a decisão",
		async () => {
			await choose(a.reference);
			await confirmGesture();
			await saved(a.id, "awaiting_store");
			await track(a.id);
			await loja
				.getByLabel("Descrição da finalização (opcional)")
				.fill("Combinado por telefone.");
			await loja.route("**/api/contacts/*/finalize", async (route) => {
				await route.fetch();
				await route.abort("failed");
			});
			await loja.getByRole("slider").press("Enter");
			await saved(a.id, "closed");
			await expect(
				loja.getByRole("button", { name: "Reabrir solicitação", exact: true }),
			).toBeVisible();
			await loja.unroute("**/api/contacts/*/finalize");
			assert.equal(
				(await current(a.id)).events.filter((e) => e.kind === "store_finalized")
					.length,
				2,
			);
		},
	);
	await check(
		"decisão de outra aba preserva descrição antiga e recusa sobrescrita",
		async () => {
			const c = await create("LOJA-CONCORRENCIA");
			await api(`/contacts/${c.id}/confirm-return`, {
				courierId: c.courierId,
				sessionId: session,
				expectedVersion: 0,
				operationId: crypto.randomUUID(),
			});
			await track(c.id);
			await loja
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await loja
				.getByLabel("O que ainda precisa resolver?")
				.fill("Texto preservado da minha decisão.");
			await api(
				`/contacts/${c.id}/finalize`,
				decisionInput(
					await current(c.id),
					crypto.randomUUID(),
					"Decisão de outra aba",
				),
			);
			await loja
				.getByRole("dialog", { name: "Reabrir solicitação" })
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await expect(
				loja.getByRole("alert").filter({ hasText: /mudou/ }),
			).toBeVisible();
			await expect(
				loja.getByLabel("O que ainda precisa resolver?"),
			).toHaveValue("Texto preservado da minha decisão.");
			assert.equal((await current(c.id)).closureKind, "store_confirmed");
		},
	);
	await check(
		"relógio encerra sem aceite e permite reabertura do automático na janela",
		async () => {
			const c = await create("LOJA-PRAZO");
			await api(`/contacts/${c.id}/confirm-return`, {
				courierId: c.courierId,
				sessionId: session,
				expectedVersion: 0,
				operationId: crypto.randomUUID(),
			});
			const deadline = (await current(c.id)).storeReviewDeadlineAt;
			await track(c.id);
			now += 24 * 3600000;
			await saved(c.id, "closed");
			assert.equal((await current(c.id)).closedAt, deadline);
			assert.equal((await current(c.id)).closureKind, "automatic");
			await loja.getByRole("link", { name: "Meus contatos" }).click();
			await loja
				.getByRole("button", {
					name: new RegExp(`Ver pedido ${c.reference}`),
				})
				.click();
			await expect(loja.getByRole("dialog")).toContainText(
				"Encerrada automaticamente",
			);
			await expect(loja.getByRole("dialog")).toContainText(
				"Loja não confirmou",
			);
			await loja.keyboard.press("Escape");
			await loja.getByRole("link", { name: "Pedir retorno" }).click();
			await loja
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await loja
				.getByLabel("O que ainda precisa resolver?")
				.fill("Preciso do retorno após o prazo.");
			await loja
				.getByRole("dialog", { name: "Reabrir solicitação" })
				.getByRole("button", { name: "Reabrir solicitação", exact: true })
				.click();
			await saved(c.id, "pending");
		},
	);
	await check(
		"Central oferece diagrama navegável e briefing da regra vigente",
		async () => {
			await expect(
				docs.getByRole("heading", {
					name: "O retorno chega. A Loja decide.",
					exact: true,
				}),
			).toBeVisible();
			await expect(docs.getByRole("group", { name: /B11 —/ })).toBeVisible();
			await docs
				.getByRole("button", {
					name: "Encerramento automático Loja não confirmou",
					exact: true,
				})
				.first()
				.click();
			await expect(
				docs.getByRole("complementary", { name: "Detalhe do nó selecionado" }),
			).toContainText("Não é aceite da Loja");
			await docs
				.locator("[data-flow=B11]")
				.screenshot({ path: `${output}/central-flow-desktop.png` });
		},
	);
	await check(
		"desktop e celular sem transbordamento; ações têm rótulos acessíveis",
		async () => {
			for (const width of [360, 390, 768, 1440])
				for (const [name, page] of Object.entries({
					loja,
					courier,
					admin,
					docs,
				})) {
					await page.setViewportSize({ width, height: 1000 });
					assert.ok(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth + 1,
						),
						`${name} overflow ${width}`,
					);
				}
			for (const [name, page] of Object.entries({
				loja,
				courier,
				admin,
				docs,
			})) {
				const result = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa"])
					.analyze();
				assert.deepEqual(
					result.violations.map((v) => v.id),
					[],
					`${name} axe`,
				);
			}
		},
	);
	assert.deepEqual(errors, []);
} catch (error) {
	for (const [name, page] of Object.entries({ loja, courier, admin, docs }))
		if (page) {
			await page
				.screenshot({ path: `${output}/failure-${name}.png`, fullPage: true })
				.catch(() => {});
			await writeFile(
				`${output}/failure-${name}.txt`,
				await page
					.locator("body")
					.innerText()
					.catch(() => ""),
			);
		}
	throw error;
} finally {
	await writeFile(
		`${output}/results.json`,
		JSON.stringify({ checks, errors }, null, 2),
	);
	await context.close();
	await browser.close();
	await app.close();
}
