import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origins = {
	loja: process.env.CHAMA_REQUESTER_ORIGIN ?? "http://localhost:4320",
	entregador: process.env.CHAMA_COURIER_ORIGIN ?? "http://localhost:4321",
	admin: process.env.CHAMA_ADMIN_ORIGIN ?? "http://localhost:4322",
};
const output =
	process.env.CHAMA_QA_OUTPUT ?? "output/playwright/shared-service";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	args: process.env.CHAMA_TAILNET_IP
		? [
				`--host-resolver-rules=MAP pure-pandora.tail323ebb.ts.net ${process.env.CHAMA_TAILNET_IP}`,
			]
		: [],
});
const errors = [];
const insecure = [];
const results = [];
const contexts = await Promise.all(
	["loja", "entregador", "admin"].map(async (app) => {
		const context = await browser.newContext({
			locale: "pt-BR",
			reducedMotion: "reduce",
			viewport:
				app === "entregador"
					? { width: 390, height: 844 }
					: { width: 1440, height: 1000 },
		});
		context.on("page", (page) => {
			page.on("pageerror", (error) =>
				errors.push({ app, message: error.message }),
			);
			if (origins[app].startsWith("https:"))
				page.on("request", (request) => {
					if (request.url().startsWith("http:")) insecure.push(request.url());
				});
		});
		return context;
	}),
);
const [storeContext] = contexts;
const [store, courier, admin] = await Promise.all(
	contexts.map((context) => context.newPage()),
);
const ready = async (page) => {
	await expect(
		page.getByText("Conectando às atualizações da demonstração…", {
			exact: true,
		}),
	).toHaveCount(0);
	await expect(page.locator(".loading-state:visible")).toHaveCount(0);
};
const check = async (name, run) => {
	try {
		const details = await run();
		results.push({ name, passed: true, ...details });
		console.log(`PASS ${name}${details ? ` ${JSON.stringify(details)}` : ""}`);
	} catch (error) {
		results.push({ name, passed: false, error: error.message });
		await Promise.all(
			[store, courier, admin].map((page, index) =>
				page
					.screenshot({
						path: `${output}/failure-${index}.png`,
						fullPage: true,
					})
					.catch(() => {}),
			),
		);
		throw error;
	}
};
const reset = async (mode) => {
	await admin.goto(`${origins.admin}/__demo`);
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
const fill = async (reference) => {
	await store.getByLabel("Referência do pedido").fill(reference);
	await store
		.getByLabel("O que precisa combinar?")
		.fill("Combinar a entrada lateral com a portaria.");
};
const send = async () => {
	await store.bringToFront();
	await store
		.getByRole("button", { name: "Pedir retorno", exact: true })
		.click();
};
const snapshot = async () => {
	const result = await admin.evaluate(async () => {
		const response = await fetch("/api/contacts");
		return { status: response.status, payload: await response.json() };
	});
	assert.equal(result.status, 200);
	return result.payload;
};
const prefix = `QA-${Date.now().toString(36)}`;
try {
	await check("Sessão única; reinício com confirmação", async () => {
		await admin.goto(`${origins.admin}/__demo`);
		await ready(admin);
		const initial = await snapshot();
		await admin
			.getByRole("button", { name: "Limpar demonstração", exact: true })
			.click();
		await admin.getByRole("button", { name: "Cancelar", exact: true }).click();
		assert.equal((await snapshot()).sessionId, initial.sessionId);
		await reset("empty");
		assert.equal((await snapshot()).contacts.length, 0);
	});
	for (const participant of ["esquina", "central"]) {
		await check(`Criar, receber e confirmar: ${participant}`, async () => {
			await Promise.all([
				store.goto(`${origins.loja}/?participant=${participant}`),
				courier.goto(`${origins.entregador}/?participant=${participant}`),
				admin.goto(`${origins.admin}/contatos`),
			]);
			await Promise.all([store, courier, admin].map(ready));
			const reference = `${prefix}-${participant}`;
			await fill(reference);
			const started = Date.now();
			await send();
			await expect(
				store.getByText(`Pedido ${reference}.`, {
					exact: true,
				}),
			).toBeVisible();
			await expect(courier.getByRole("heading", { level: 1 })).toContainText(
				reference,
				{ timeout: 2000 },
			);
			const row = admin.getByRole("row").filter({ hasText: reference });
			await expect(row).toBeVisible({ timeout: 2000 });
			const createMs = Date.now() - started;
			assert(createMs < 2000, `Criação levou ${createMs}ms`);
			await store.reload();
			await ready(store);
			await expect(
				store.getByRole("list", { name: "Solicitações pendentes" }),
			).toContainText(reference);
			await courier.bringToFront();
			await courier
				.getByRole("button", { name: "Já falei com a loja", exact: true })
				.click();
			const confirmed = Date.now();
			await courier
				.getByRole("button", { name: "Sim, já falei", exact: true })
				.click();
			await expect(row).toContainText("Conversa confirmada", { timeout: 2000 });
			await expect(
				store.getByRole("button").filter({ hasText: `Pedido ${reference}` }),
			).toHaveCount(0, { timeout: 2000 });
			const confirmMs = Date.now() - confirmed;
			assert(confirmMs < 2000, `Confirmação levou ${confirmMs}ms`);
			await store.goto(`${origins.loja}/contatos?participant=${participant}`);
			await ready(store);
			await expect(
				store.getByRole("button", {
					name: `Ver pedido ${reference}`,
					exact: true,
				}),
			).toBeVisible();
			const contacts = (await snapshot()).contacts;
			const contact = contacts.find(
				(contact) => contact.reference === reference,
			);
			assert.equal(contact.status, "attended");
			assert.equal(contact.events.length, 3);
			return { createMs, confirmMs };
		});
	}
	await check("Métricas do admin refletem as duas conversas", async () => {
		await admin.goto(origins.admin);
		await ready(admin);
		await expect(
			admin.getByRole("article").filter({ hasText: "Conversas confirmadas" }),
		).toContainText("2");
	});
	await check(
		"Perda de confirmação e reenvio não duplicam o registro",
		async () => {
			await store.goto(`${origins.loja}/`);
			await ready(store);
			const reference = `${prefix}-retry`;
			await fill(reference);
			let lost = true;
			const handler = async (route) => {
				if (route.request().method() === "POST" && lost) {
					lost = false;
					const status = await admin.evaluate(async (payload) => {
						const response = await fetch("/api/contacts", {
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify(payload),
						});
						return response.status;
					}, route.request().postDataJSON());
					assert.equal(status, 201);
					await route.abort("failed");
				} else await route.continue();
			};
			await store.route("**/api/contacts", handler);
			await send();
			await expect(
				store
					.getByRole("alert")
					.filter({ hasText: "Sem confirmação do serviço" }),
			).toContainText("Sem confirmação do serviço");
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				reference,
			);
			assert.equal(
				(await snapshot()).contacts.filter(
					(contact) => contact.reference === reference,
				).length,
				1,
			);
			await store.unroute("**/api/contacts", handler);
			await send();
			await expect(
				store.getByText(`Pedido ${reference}.`, {
					exact: true,
				}),
			).toBeVisible();
			assert.equal(
				(await snapshot()).contacts.filter(
					(contact) => contact.reference === reference,
				).length,
				1,
			);
		},
	);
	await check(
		"Desconexão preserva dados e rascunho; reconexão recupera mudanças",
		async () => {
			await fill(`${prefix}-draft`);
			const existing = (await snapshot()).contacts.length;
			await storeContext.setOffline(true);
			await store.evaluate(async () => {
				try {
					await fetch("/api/contacts");
				} catch {
					/* A próxima ação do app demonstra a falha sem sucesso visual. */
				}
			});
			await send();
			await expect(
				store
					.getByRole("alert")
					.filter({ hasText: "Sem confirmação do serviço" }),
			).toBeVisible({ timeout: 12000 });
			await expect(store.getByText(/Atualização interrompida/)).toBeVisible();
			await expect(
				store.getByRole("list", { name: "Solicitações pendentes" }),
			).toContainText(`${prefix}-retry`);
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				`${prefix}-draft`,
			);
			assert.equal((await snapshot()).contacts.length, existing);
			const missedReference = `${prefix}-missed`;
			const otherStore = await contexts[2].newPage();
			await otherStore.goto(origins.loja);
			await ready(otherStore);
			await otherStore.getByLabel("Referência do pedido").fill(missedReference);
			await otherStore
				.getByLabel("O que precisa combinar?")
				.fill("Contato criado durante a desconexão.");
			await otherStore
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect(
				otherStore.getByText(`Pedido ${missedReference}.`, { exact: true }),
			).toBeVisible();
			await otherStore.close();
			await expect(
				store.getByText(`Pedido ${missedReference}`, { exact: true }),
			).toHaveCount(0);
			await storeContext.setOffline(false);
			await expect(store.getByText(/Atualização interrompida/)).toHaveCount(0, {
				timeout: 15000,
			});
			await expect(
				store.getByRole("list", { name: "Solicitações pendentes" }),
			).toContainText(missedReference, { timeout: 2000 });
			assert.equal((await snapshot()).contacts.length, existing + 1);
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				`${prefix}-draft`,
			);
		},
	);
	await check(
		"Reinício propaga, preserva rascunho e cenários locais ficam isolados",
		async () => {
			await reset("empty");
			await expect(
				store.getByText(`Pedido ${prefix}-retry`, { exact: true }),
			).toHaveCount(0, { timeout: 2000 });
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				`${prefix}-draft`,
			);
			await courier.goto(`${origins.entregador}/?scenario=normal`);
			await expect(courier.getByRole("heading", { level: 1 })).toBeVisible();
			assert.equal((await snapshot()).contacts.length, 0);
			await reset("examples");
			assert((await snapshot()).contacts.length > 6);
		},
	);
	await check("Previews, navegação e evidências finais", async () => {
		await Promise.all([
			store.goto(origins.loja),
			courier.goto(origins.entregador),
			admin.goto(origins.admin),
		]);
		await Promise.all([store, courier, admin].map(ready));
		for (const [app, page] of [
			["loja", store],
			["entregador", courier],
			["admin", admin],
		]) {
			await expect(page.getByText(/Atualização interrompida/)).toHaveCount(0);
			await page.screenshot({ path: `${output}/${app}.png`, fullPage: true });
			assert(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
				`${app}: overflow horizontal`,
			);
		}
		assert.deepEqual(errors, []);
		assert.deepEqual(insecure, []);
	});
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify(
			{
				observedAt: new Date().toISOString(),
				origins,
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
