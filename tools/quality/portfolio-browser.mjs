import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = process.env.CHAMA_PORTFOLIO_ORIGIN ?? "http://localhost:51925";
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
const results = [];
for (const context of contexts)
	context.on("page", (page) =>
		page.on("pageerror", (error) => errors.push(error.message)),
	);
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
	await expect(page.getByText(/Conectando às atualizações/)).toHaveCount(0, { timeout: 20000 });
	await expect(page.locator(".loading-state:visible")).toHaveCount(0);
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
				{ timeout: 2000 },
			);
			const row = admin.getByRole("row").filter({ hasText: ref });
			await expect(row).toBeVisible({ timeout: 2000 });
			const createMs = Date.now() - start;
			await courier
				.getByRole("button", { name: "Já falei com a loja", exact: true })
				.click();
			const confirm = Date.now();
			await courier
				.getByRole("button", { name: "Sim, já falei", exact: true })
				.click();
			await expect(row).toContainText("Conversa confirmada", { timeout: 2000 });
			assert.deepEqual(await snapshot(pages[1][0]), other);
			return { createMs, confirmMs: Date.now() - confirm };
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
				).toBeVisible({ timeout: 2000 });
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
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify(
			{ observedAt: new Date().toISOString(), origin, results, errors },
			null,
			2,
		),
	);
	await browser.close();
}
