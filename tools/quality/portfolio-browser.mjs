import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { chooseFilter } from "./admin-controls.mjs";

const origin = process.env.CHAMA_PORTFOLIO_ORIGIN ?? "http://localhost:51925";
// Public HTTPS includes two network trips (SSE notice, then fresh snapshot); record observed latency without imposing a local-only SLA.
const updateTimeout = 10000;
const output = process.env.CHAMA_QA_OUTPUT ?? "output/playwright/portfolio";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
});
const contexts = await Promise.all(
	[0, 1].map(() =>
		browser.newContext({
			locale: "pt-BR",
			viewport: { width: 1440, height: 1000 },
			reducedMotion: "reduce",
		}),
	),
);
// Scope Vercel validation credentials to this deployment origin only.
if (process.env.CHAMA_VERCEL_BYPASS)
	for (const context of contexts)
		await context.route("**/*", async (route) => {
			if (new URL(route.request().url()).origin === origin)
				await route.continue({
					headers: {
						...route.request().headers(),
						"x-vercel-protection-bypass": process.env.CHAMA_VERCEL_BYPASS,
					},
				});
			else await route.continue();
		});
const errors = [];
const insecure = [];
const results = [];
let build;
for (const context of contexts)
	context.on("page", (page) => {
		page.on("pageerror", (error) => errors.push(error.message));
		if (origin.startsWith("https:"))
			page.on("request", (request) => {
				if (request.url().startsWith("http:")) insecure.push(request.url());
			});
	});
const pages = await Promise.all(
	contexts.map((context) =>
		Promise.all([0, 1, 2].map(() => context.newPage())),
	),
);
const [store, courier, admin] = pages[0];
const snapshot = (page) =>
	page.evaluate(async () => {
		const response = await fetch("/api/contacts");
		if (!response.ok) throw new Error(`API ${response.status}`);
		return response.json();
	});
const ready = async (page) => {
	await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible({
		timeout: 20000,
	});
	await expect(page.getByText(/Conectando às atualizações/)).toHaveCount(0, {
		timeout: 20000,
	});
	await expect(page.locator(".loading-state:visible")).toHaveCount(0, {
		timeout: 20000,
	});
};
const check = async (name, run) => {
	try {
		const detail = await run();
		if (detail?.skipped) {
			results.push({ name, skipped: detail.skipped });
			console.log(`SKIP ${name}`);
			return;
		}
		results.push({ name, passed: true, ...detail });
		console.log(`PASS ${name}`);
	} catch (error) {
		results.push({ name, passed: false, error: error.message });
		for (const [i, page] of pages.flat().entries())
			await page
				.screenshot({ path: `${output}/failure-${i}.png`, fullPage: true })
				.catch(() => {});
		throw error;
	}
};
const reset = async (mode) => {
	await admin.goto(`${origin}/admin/__demo`);
	await ready(admin);
	await admin
		.getByRole("button", {
			name: mode === "empty" ? "Limpar demonstração" : "Restaurar exemplos",
			exact: true,
		})
		.click();
	await admin
		.getByRole("button", { name: "Confirmar reinício", exact: true })
		.click();
	await expect(
		admin.getByText("Demonstração reiniciada nos três apps.", { exact: true }),
	).toBeVisible();
};
const ref = `PORTFOLIO-${Date.now().toString(36)}`;
try {
	await check("Duas pessoas, seis abas e sessões independentes", async () => {
		for (const visitor of pages) {
			await Promise.all(
				visitor.map((page, index) =>
					page.goto(`${origin}/${["loja", "entregador", "admin"][index]}/`),
				),
			);
			await Promise.all(visitor.map(ready));
		}
		build = await store.evaluate(
			async () => await (await fetch("/release.json")).json(),
		);
		const snapshots = await Promise.all(pages.flat().map(snapshot));
		assert(
			snapshots
				.slice(0, 3)
				.every((s) => s.sessionId === snapshots[0].sessionId),
		);
		assert(
			snapshots.slice(3).every((s) => s.sessionId === snapshots[3].sessionId),
		);
		assert.notEqual(snapshots[0].sessionId, snapshots[3].sessionId);
		const cookies = await contexts[0].cookies();
		const cookie = cookies.find((c) => c.name === "chama-demo");
		assert(cookie?.httpOnly);
		assert.equal(cookie?.sameSite, "Lax");
		if (origin.startsWith("https:")) assert(cookie?.secure);
	});
	await check(
		"Criar e confirmar reflete nos três apps sem afetar outro visitante",
		async () => {
			const other = await snapshot(pages[1][0]);
			await reset("empty");
			await expect(
				courier.getByText("Nenhum retorno pendente", { exact: true }),
			).toBeVisible();
			await admin.goto(`${origin}/admin/contatos`);
			await ready(admin);
			await store.getByLabel("Referência do pedido").fill(ref);
			await store
				.getByLabel("O que precisa combinar?")
				.fill("Combinar o acesso na demonstração pública.");
			const start = Date.now();
			await store
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(courier.getByRole("heading", { level: 1 })).toHaveText(
				`Pedido ${ref}`,
				{ timeout: updateTimeout },
			);
			const row = admin.getByRole("row").filter({ hasText: ref });
			await expect(row).toBeVisible({ timeout: updateTimeout });
			const createMs = Date.now() - start;
			await courier
				.getByRole("button", { name: "Já falei com a loja", exact: true })
				.click();
			const confirm = Date.now();
			await courier
				.getByRole("button", { name: "Sim, já falei", exact: true })
				.click();
			await expect(row).toContainText("Conversa confirmada", {
				timeout: updateTimeout,
			});
			assert.deepEqual(await snapshot(pages[1][0]), other);
			return { createMs, confirmMs: Date.now() - confirm };
		},
	);
	await check(
		"Perfis, telefones distintos, registro completo e filtro por status (CA01–CA08)",
		async () => {
			await expect(
				store.getByText("Telefone interno do entregador", { exact: true }),
			).toHaveCount(0);
			await expect(
				courier.getByText("(11) 90000-0001", { exact: true }),
			).toBeVisible();
			await admin
				.getByRole("button", { name: `Ver pedido ${ref}`, exact: true })
				.first()
				.click();
			const dialog = admin.getByRole("dialog");
			await expect(
				dialog.getByText("(11) 90000-0001", { exact: true }),
			).toBeVisible();
			await expect(
				dialog.getByText("(11) 90000-0011", { exact: true }),
			).toBeVisible();
			await expect(
				dialog.getByText("Aviso interno simulado", { exact: true }).first(),
			).toBeVisible();
			await dialog.getByRole("button", { name: "Fechar", exact: true }).click();
			await chooseFilter(admin, "Status", "Aguardando retorno");
			await expect(admin.getByRole("row").filter({ hasText: ref })).toHaveCount(
				0,
			);
			await chooseFilter(admin, "Status", "Conversa confirmada");
			await expect(
				admin.getByRole("row").filter({ hasText: ref }),
			).toBeVisible();
			await admin
				.getByRole("button", {
					name: "Remover filtro: Conversa confirmada",
					exact: true,
				})
				.click();
			assert.equal((await snapshot(admin)).contacts.length, 1);
			const cache = await admin.evaluate(async () =>
				(await fetch("/api/contacts")).headers.get("cache-control"),
			);
			assert(cache.includes("no-store"));
		},
	);
	await check(
		"Configurações compartilhadas: pausa, motivo, retomada, atenção e isolamento (CA09)",
		async () => {
			const before = await snapshot(admin);
			const reference = `${ref}-paused`;
			await store.getByLabel("Referência do pedido").fill(reference);
			await store
				.getByLabel("O que precisa combinar?")
				.fill("Preservar o formulário enquanto a loja estiver pausada.");
			await admin.goto(`${origin}/admin/configuracoes`);
			await admin
				.getByRole("button", { name: "Pausar Loja da Esquina", exact: true })
				.click();
			await admin
				.getByLabel("Motivo da pausa")
				.fill("Intervalo da demonstração");
			await admin
				.getByRole("button", { name: "Confirmar pausa", exact: true })
				.click();
			await expect(
				admin.getByRole("button", {
					name: "Retomar Loja da Esquina",
					exact: true,
				}),
			).toBeVisible();
			await admin.reload();
			await expect(
				admin.getByRole("button", {
					name: "Retomar Loja da Esquina",
					exact: true,
				}),
			).toBeVisible();
			await store
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(store.locator("form").getByRole("alert")).toContainText(
				"Intervalo da demonstração",
			);
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				reference,
			);
			assert.deepEqual((await snapshot(admin)).contacts, before.contacts);
			const other = await pages[1][2].evaluate(
				async () => (await (await fetch("/api/settings")).json()).settings,
			);
			assert(other.stores.every((item) => !item.paused));
			const secondStore = await contexts[0].newPage();
			await secondStore.goto(`${origin}/loja/?participant=central`);
			await secondStore
				.getByLabel("Referência do pedido")
				.fill(`${ref}-other-store`);
			await secondStore
				.getByLabel("O que precisa combinar?")
				.fill("Outra loja continua disponível.");
			await secondStore
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(
				secondStore.getByText(`Pedido ${ref}-other-store.`, { exact: true }),
			).toBeVisible();
			await secondStore.close();
			await admin
				.getByRole("button", { name: "Retomar Loja da Esquina", exact: true })
				.click();
			await admin
				.getByRole("button", { name: "Confirmar retomada", exact: true })
				.click();
			await expect(
				admin.getByRole("button", {
					name: "Pausar Loja da Esquina",
					exact: true,
				}),
			).toBeVisible();
			await store
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(
				store.getByText(`Pedido ${reference}.`, { exact: true }),
			).toBeVisible();
			await admin.getByLabel("Tempo de atenção, em minutos").fill("1");
			await admin
				.getByRole("tabpanel", { name: "Operação", exact: true })
				.getByRole("button", { name: "Salvar alterações", exact: true })
				.click();
			await expect(
				admin.getByText("Tempo de atenção atualizado.", { exact: true }),
			).toBeVisible();
			assert.equal(
				(
					await pages[0][1].evaluate(
						async () => (await (await fetch("/api/settings")).json()).settings,
					)
				).attentionMinutes,
				1,
			);
			await admin.clock.setFixedTime(new Date(Date.now() + 120000));
			await admin.getByRole("link", { name: "Contatos", exact: true }).click();
			await expect(
				admin
					.getByRole("row")
					.filter({ hasText: reference })
					.locator("[data-attention=true]"),
			).toBeVisible();
			await admin.clock.setSystemTime(new Date());
		},
	);
	await check("Perda de resposta permite retry sem duplicar", async () => {
		const reference = `${ref}-retry`;
		await store.getByLabel("Referência do pedido").fill(reference);
		await store
			.getByLabel("O que precisa combinar?")
			.fill("Confirmar uma única criação após resposta perdida.");
		let lost = true;
		const handler = async (route) => {
			if (route.request().method() === "POST" && lost) {
				lost = false;
				const response = await route.fetch({
					headers: {
						...route.request().headers(),
						...(process.env.CHAMA_VERCEL_BYPASS
							? {
									"x-vercel-protection-bypass": process.env.CHAMA_VERCEL_BYPASS,
								}
							: {}),
					},
				});
				assert.equal(response.status(), 201);
				await route.abort("failed");
			} else await route.fallback();
		};
		await store.route("**/api/contacts", handler);
		await store
			.getByRole("button", { name: "Pedir retorno", exact: true })
			.click();
		await expect(store.locator("form").getByRole("alert")).toContainText(
			"Sem confirmação do serviço",
		);
		await expect(store.getByLabel("Referência do pedido")).toHaveValue(
			reference,
		);
		assert.equal(
			(await snapshot(admin)).contacts.filter((c) => c.reference === reference)
				.length,
			1,
		);
		await store.unroute("**/api/contacts", handler);
		await store
			.getByRole("button", { name: "Pedir retorno", exact: true })
			.click();
		await expect(
			store.getByText(`Pedido ${reference}.`, { exact: true }),
		).toBeVisible();
		assert.equal(
			(await snapshot(admin)).contacts.filter((c) => c.reference === reference)
				.length,
			1,
		);
	});
	await check(
		"Desconexão preserva formulário e recupera o estado sem enviar automaticamente",
		async () => {
			const draft = `${ref}-offline`;
			await store.getByLabel("Referência do pedido").fill(draft);
			await store
				.getByLabel("O que precisa combinar?")
				.fill("Este rascunho não deve ser enviado ao reconectar.");
			const current = await snapshot(admin);
			await contexts[0].setOffline(true);
			await store
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(store.locator("form").getByRole("alert")).toContainText(
				"Sem confirmação do serviço",
			);
			await expect(store.getByText(/Atualização interrompida/)).toBeVisible();
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(draft);
			const missed = `${ref}-missed`;
			const response = await contexts[0].request.post(
				`${origin}/api/contacts`,
				{
					maxRedirects: 0,
					headers: process.env.CHAMA_VERCEL_BYPASS
						? { "x-vercel-protection-bypass": process.env.CHAMA_VERCEL_BYPASS }
						: {},
					data: {
						sessionId: current.sessionId,
						storeId: "esquina",
						operationId: missed,
						data: {
							reference: missed,
							contactName: "QA",
							phone: "11900000001",
							message: "Mudança durante a desconexão.",
						},
					},
				},
			);
			assert.equal(response.status(), 201);
			await contexts[0].setOffline(false);
			await expect(store.getByText(/Atualização interrompida/)).toHaveCount(0, {
				timeout: 20000,
			});
			await expect(
				store.getByRole("list", { name: "Solicitações pendentes" }),
			).toContainText(missed, { timeout: 10000 });
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(draft);
			const after = await snapshot(admin);
			assert.equal(after.contacts.length, current.contacts.length + 1);
			assert(!after.contacts.some((c) => c.reference === draft));
		},
	);
	await check("Rotas profundas, links e rascunho preservado", async () => {
		await store.getByLabel("Referência do pedido").fill("RASCUNHO-PUBLICO");
		await store
			.getByLabel("O que precisa combinar?")
			.fill("O texto permanece ao navegar.");
		await store
			.getByRole("link", { name: "Meus contatos", exact: true })
			.click();
		await expect(store).toHaveURL(/\/loja\/contatos/);
		await store.reload();
		await ready(store);
		await store
			.getByRole("link", { name: "Pedir retorno", exact: true })
			.click();
		await expect(store).toHaveURL(/\/loja\//);
		// Reload intentionally resets only the local draft; navigation alone must retain the next draft.
		await store.getByLabel("Referência do pedido").fill("RASCUNHO-PUBLICO");
		await store
			.getByRole("link", { name: "Meus contatos", exact: true })
			.click();
		await store
			.getByRole("link", { name: "Pedir retorno", exact: true })
			.click();
		await expect(store.getByLabel("Referência do pedido")).toHaveValue(
			"RASCUNHO-PUBLICO",
		);
		await admin.getByRole("link", { name: "Visão geral", exact: true }).click();
		await expect(admin).toHaveURL(/\/admin\//);
		await courier.getByRole("link", { name: "Chama — início" }).click();
		await expect(courier).toHaveURL(/\/entregador\//);
	});
	await check(
		"Expiração preserva formulário e permite retomar sem envio automático",
		async () => {
			await store.route("**/api/contacts", async (route) => {
				if (route.request().method() === "GET")
					await route.fulfill({
						status: 410,
						contentType: "application/json",
						body: JSON.stringify({
							message: "Sua demonstração expirou.",
							code: "session_expired",
						}),
					});
				else await route.continue();
			});
			await store.evaluate(() => window.dispatchEvent(new Event("online")));
			await expect(
				store.getByRole("button", {
					name: "Iniciar nova demonstração",
					exact: true,
				}),
			).toBeVisible();
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				"RASCUNHO-PUBLICO",
			);
			await store.unroute("**/api/contacts");
			await store
				.getByRole("button", { name: "Iniciar nova demonstração", exact: true })
				.click();
			await ready(store);
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				"RASCUNHO-PUBLICO",
			);
			assert(
				!(await snapshot(store)).contacts.some(
					(c) => c.reference === "RASCUNHO-PUBLICO",
				),
			);
		},
	);
	await check(
		"Central e apresentação independem da sessão e abrem os apps públicos",
		async () => {
			const page = await contexts[0].newPage();
			await page.goto(origin);
			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
			await page.goto(`${origin}/apresentacao/solucao`);
			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
			for (const [label, path] of [
				["Loja", "loja"],
				["Entregador", "entregador"],
				["Admin", "admin"],
			])
				await expect(
					page
						.getByRole("link", { name: new RegExp(`Abrir ${label}`) })
						.first(),
				).toHaveAttribute("href", `/${path}/`);
			await page.screenshot({
				path: `${output}/apresentacao.png`,
				fullPage: true,
			});
			await page.close();
		},
	);
	await check(
		"SSE público permanece funcional durante três minutos",
		async () => {
			if (process.env.CHAMA_SSE_SOAK !== "true")
				return {
					skipped:
						"Enable CHAMA_SSE_SOAK=true for the deployed three-minute check",
				};
			await admin.goto(`${origin}/admin/contatos`);
			await ready(admin);
			for (let minute = 0; minute < 3; minute++) {
				for (let quarter = 0; quarter < 4; quarter++)
					await store.waitForTimeout(15000);
				const current = await snapshot(store);
				await store.evaluate(
					async (input) => {
						const response = await fetch("/api/contacts", {
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify(input),
						});
						if (!response.ok) throw new Error(`POST ${response.status}`);
					},
					{
						sessionId: current.sessionId,
						storeId: "esquina",
						data: {
							reference: `${ref}-soak-${minute}`,
							contactName: "QA",
							phone: "11900000001",
							message: "Verificação do canal público.",
						},
						operationId: `soak-${minute}-${ref}`,
					},
				);
				await expect(
					admin.getByRole("row").filter({ hasText: `${ref}-soak-${minute}` }),
				).toBeVisible({ timeout: updateTimeout });
				console.log(`SSE minute ${minute + 1}/3 passed`);
			}
			return { durationMinutes: 3 };
		},
	);
	await reset("examples");
	for (const [index, page] of pages[0].entries()) {
		await page.goto(`${origin}/${["loja", "entregador", "admin"][index]}/`);
		await ready(page);
		await page.screenshot({
			path: `${output}/${["loja", "entregador", "admin"][index]}.png`,
			fullPage: true,
		});
	}
	assert.deepEqual(errors, []);
	assert.deepEqual(insecure, []);
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify(
			{
				observedAt: new Date().toISOString(),
				origin,
				build,
				results,
				errors,
				insecure,
			},
			null,
			2,
		),
	);
	await browser.close();
}
