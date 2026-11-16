import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { chooseFilter } from "./admin-controls.mjs";

const origin = process.env.CHAMA_PORTFOLIO_ORIGIN ?? "http://localhost:51925";
const urls = {
	loja: process.env.CHAMA_QA_LOJA_URL ?? `${origin}/loja/`,
	entregador: process.env.CHAMA_QA_ENTREGADOR_URL ?? `${origin}/entregador/`,
	admin: process.env.CHAMA_QA_ADMIN_URL ?? `${origin}/admin/`,
};
const bypass = JSON.parse(process.env.CHAMA_QA_BYPASS_MAP ?? "{}");
const output = process.env.CHAMA_QA_OUTPUT ?? "output/playwright/shared-pwa";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
});
const contexts = await Promise.all(
	[0, 1, 2].map((i) =>
		browser.newContext({
			locale: "pt-BR",
			reducedMotion: "reduce",
			viewport:
				i === 1 ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
		}),
	),
);
const errors = [],
	insecure = [],
	results = [];
for (const context of contexts) {
	if (process.env.CHAMA_VERCEL_BYPASS || Object.keys(bypass).length)
		await context.route("**/*", (route) =>
			bypass[new URL(route.request().url()).origin] ||
			(process.env.CHAMA_VERCEL_BYPASS &&
				new URL(route.request().url()).origin === origin)
				? route.continue({
						headers: {
							...route.request().headers(),
							"x-vercel-protection-bypass":
								bypass[new URL(route.request().url()).origin] ??
								process.env.CHAMA_VERCEL_BYPASS,
						},
					})
				: route.continue(),
		);
	context.on("page", (page) => {
		page.on("pageerror", (error) => errors.push(error.message));
		if (origin.startsWith("https:"))
			page.on("request", (request) => {
				if (request.url().startsWith("http:")) insecure.push(request.url());
			});
	});
}
const [store, courier, admin] = await Promise.all(
	contexts.map((c) => c.newPage()),
);
let build;
const snapshot = (page) =>
	page.evaluate(async () => {
		const r = await fetch("/api/contacts");
		if (!r.ok) throw Error(`GET ${r.status}`);
		return r.json();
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
const reset = async (mode) => {
	await admin.goto(new URL("__demo", urls.admin).href);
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
	).toBeVisible({ timeout: 15000 });
};
const fill = async (reference) => {
	await store.getByLabel("Referência do pedido").fill(reference);
	await store
		.getByLabel("O que precisa combinar?")
		.fill("Combinar o acesso na demonstração compartilhada.");
};
const send = () =>
	store.getByRole("button", { name: "Pedir retorno", exact: true }).click();
const check = async (name, run) => {
	try {
		const detail = await run();
		results.push({
			name,
			...(detail?.skipped ? detail : { passed: true, ...detail }),
		});
		console.log(`${detail?.skipped ? "SKIP" : "PASS"} ${name}`);
	} catch (error) {
		results.push({ name, passed: false, error: error.message });
		for (const [i, page] of [store, courier, admin].entries())
			await page
				.screenshot({ path: `${output}/failure-${i}.png`, fullPage: true })
				.catch(() => {});
		throw error;
	}
};
const ref = `SHARED-${Date.now().toString(36)}`;
try {
	await check(
		"Três navegadores independentes usam a mesma operação",
		async () => {
			await Promise.all(
				[store, courier, admin].map((page, i) =>
					page.goto(urls[["loja", "entregador", "admin"][i]]),
				),
			);
			await Promise.all([store, courier, admin].map(ready));
			const states = await Promise.all([store, courier, admin].map(snapshot));
			assert(states.every((s) => s.sessionId === states[0].sessionId));
			build = await store.evaluate(
				async () => await (await fetch("/release.json")).json(),
			);
		},
	);
	await check(
		"Manifesto, ícones e instruções de instalação do PWA",
		async () => {
			const manifest = await courier.evaluate(async () => {
				const link = document.querySelector('link[rel="manifest"]');
				if (!link) throw Error("Sem manifesto");
				const response = await fetch(link.href);
				if (!response.ok) throw Error("Manifesto indisponível");
				return { url: response.url, data: await response.json() };
			});
			for (const field of ["id", "scope", "start_url"])
				assert.equal(
					new URL(manifest.data[field], manifest.url).pathname,
					new URL(urls.entregador).pathname,
				);
			assert.equal(manifest.data.display, "standalone");
			for (const size of [192, 512]) {
				const icon = manifest.data.icons.find(
					(icon) => icon.sizes === `${size}x${size}`,
				);
				assert(icon);
				const dimensions = await courier.evaluate(async (url) => {
					const image = new Image();
					image.src = url;
					await image.decode();
					return [image.naturalWidth, image.naturalHeight];
				}, new URL(icon.src, manifest.url).href);
				assert.deepEqual(dimensions, [size, size]);
			}
			const cdp = await contexts[1].newCDPSession(courier);
			const parsed = await cdp.send("Page.getAppManifest");
			assert.deepEqual(parsed.errors, []);
			await cdp.detach();
			await courier
				.getByRole("button", { name: "Instalar app", exact: true })
				.click();
			const dialog = courier.getByRole("dialog");
			await expect(
				dialog.getByText("Android · Chrome", { exact: true }),
			).toBeVisible();
			await expect(
				dialog.getByText("iPhone · Safari", { exact: true }),
			).toBeVisible();
			await courier.screenshot({
				path: `${output}/install-help.png`,
				fullPage: true,
			});
			await dialog.getByRole("button", { name: "Fechar", exact: true }).click();
			await expect(
				courier.getByRole("button", { name: "Instalar app", exact: true }),
			).toBeFocused();
			await courier.evaluate(() => {
				const event = new Event("beforeinstallprompt", { cancelable: true });
				event.prompt = async () => {
					window.__qaInstallPrompt = (window.__qaInstallPrompt ?? 0) + 1;
				};
				event.userChoice = Promise.resolve({ outcome: "accepted" });
				window.dispatchEvent(event);
			});
			await courier
				.getByRole("button", { name: "Instalar app", exact: true })
				.click();
			assert.equal(await courier.evaluate(() => window.__qaInstallPrompt), 1);
			await courier.evaluate(() =>
				window.dispatchEvent(new Event("appinstalled")),
			);
			await expect(
				courier.getByRole("button", { name: "Instalar app", exact: true }),
			).toHaveCount(0);
			return {
				manifest: manifest.data,
				installationEvents:
					"Simulated; not evidence of installation on a physical Android or iPhone",
			};
		},
	);
	await check(
		"Loja cria, celular recebe e confirmação atualiza o Admin",
		async () => {
			await reset("empty");
			await admin.goto(new URL("contatos", urls.admin).href);
			await ready(admin);
			await expect(courier.locator("#empty-heading")).toBeVisible({
				timeout: 10000,
			});
			await fill(ref);
			const start = Date.now();
			await send();
			await expect(courier.locator("#contact-heading")).toContainText(ref, {
				timeout: 15000,
			});
			const row = admin.getByRole("row").filter({ hasText: ref });
			await expect(row).toContainText("Aguardando retorno", { timeout: 15000 });
			const createMs = Date.now() - start;
			const confirmed = Date.now();
			await courier
				.getByRole("slider", {
					name: new RegExp(`Confirmar conversa do pedido ${ref}`),
				})
				.press("Enter");
			await expect(row).toContainText("Conversa confirmada", {
				timeout: 15000,
			});
			await chooseFilter(admin, "Status", "Aguardando retorno");
			await expect(row).toHaveCount(0);
			await chooseFilter(admin, "Status", "Conversa confirmada");
			await expect(row).toBeVisible();
			await admin
				.getByRole("button", {
					name: "Remover filtro: Conversa confirmada",
					exact: true,
				})
				.click();
			await chooseFilter(admin, "Entregador", "Gabriel");
			await expect(row).toBeVisible();
			await admin
				.getByRole("button", { name: "Remover filtro: Gabriel", exact: true })
				.click();
			assert.deepEqual(await snapshot(store), await snapshot(admin));
			return { createMs, confirmMs: Date.now() - confirmed };
		},
	);
	await check(
		"Pausa e retomada no Admin afetam a Loja em outro navegador",
		async () => {
			await fill(`${ref}-pause`);
			const before = await snapshot(store);
			await admin.goto(new URL("configuracoes", urls.admin).href);
			await admin
				.getByRole("button", { name: "Pausar Z Deli", exact: true })
				.click();
			await admin
				.getByLabel("Motivo da pausa")
				.fill("Intervalo da demonstração");
			await admin
				.getByRole("button", { name: "Confirmar pausa", exact: true })
				.click();
			await expect(
				admin.getByRole("button", {
					name: "Retomar Z Deli",
					exact: true,
				}),
			).toBeVisible();
			await send();
			await expect(store.locator("form").getByRole("alert")).toContainText(
				"Intervalo da demonstração",
				{ timeout: 15000 },
			);
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				`${ref}-pause`,
			);
			assert.deepEqual((await snapshot(store)).contacts, before.contacts);
			await admin
				.getByRole("button", { name: "Retomar Z Deli", exact: true })
				.click();
			await admin
				.getByRole("button", { name: "Confirmar retomada", exact: true })
				.click();
			await expect(
				admin.getByRole("button", {
					name: "Pausar Z Deli",
					exact: true,
				}),
			).toBeVisible();
			await send();
			await expect(
				store.getByText(`Pedido ${ref}-pause.`, { exact: true }),
			).toBeVisible({ timeout: 15000 });
		},
	);
	await check(
		"Reenvio após perder resposta não duplica um pedido",
		async () => {
			await fill(`${ref}-retry`);
			let lost = true;
			const handler = async (route) => {
				if (route.request().method() === "POST" && lost) {
					lost = false;
					const response = await route.fetch({
						headers: {
							...route.request().headers(),
							...(process.env.CHAMA_VERCEL_BYPASS ||
							bypass[new URL(urls.loja).origin]
								? {
										"x-vercel-protection-bypass":
											bypass[new URL(urls.loja).origin] ??
											process.env.CHAMA_VERCEL_BYPASS,
									}
								: {}),
						},
					});
					assert.equal(response.status(), 201);
					await route.abort("failed");
				} else await route.fallback();
			};
			await store.route("**/api/contacts", handler);
			await send();
			await expect(store.locator("form").getByRole("alert")).toContainText(
				"Sem confirmação do serviço",
				{ timeout: 15000 },
			);
			await store.unroute("**/api/contacts", handler);
			await send();
			await expect(
				store.getByText(`Pedido ${ref}-retry.`, { exact: true }),
			).toBeVisible({ timeout: 15000 });
			assert.equal(
				(await snapshot(admin)).contacts.filter(
					(c) => c.reference === `${ref}-retry`,
				).length,
				1,
			);
		},
	);
	await check(
		"Desconexão e retorno ao primeiro plano recuperam o estado",
		async () => {
			await contexts[1].setOffline(true);
			await fill(`${ref}-resume`);
			await send();
			await expect(
				store.getByText(`Pedido ${ref}-resume.`, { exact: true }),
			).toBeVisible({ timeout: 15000 });
			await contexts[1].setOffline(false);
			await courier.evaluate(() =>
				document.dispatchEvent(new Event("visibilitychange")),
			);
			await expect(courier.locator("body")).toContainText(`${ref}-resume`, {
				timeout: 20000,
			});
			assert.deepEqual(await snapshot(courier), await snapshot(admin));
		},
	);
	await check("Reinício manual é global e preserva rascunho", async () => {
		await fill(`${ref}-draft`);
		const old = await snapshot(store);
		await reset("empty");
		await expect(courier.locator("#empty-heading")).toBeVisible({
			timeout: 15000,
		});
		await expect(store.getByLabel("Referência do pedido")).toHaveValue(
			`${ref}-draft`,
		);
		const snapshots = await Promise.all([store, courier, admin].map(snapshot));
		assert(
			snapshots.every(
				(s) =>
					s.sessionId === snapshots[0].sessionId && s.contacts.length === 0,
			),
		);
		assert.notEqual(old.sessionId, snapshots[0].sessionId);
	});
	await check(
		"SSE funciona por três minutos no endereço publicado",
		async () => {
			if (process.env.CHAMA_SSE_SOAK !== "true")
				return { skipped: "Enable CHAMA_SSE_SOAK=true for the deployed check" };
			await admin.goto(new URL("contatos", urls.admin).href);
			await ready(admin);
			for (let minute = 0; minute < 3; minute++) {
				for (let quarter = 0; quarter < 4; quarter++)
					await store.waitForTimeout(15000);
				const current = await snapshot(store);
				const reference = `${ref}-sse-${minute}`;
				await store.evaluate(
					async (input) => {
						const response = await fetch("/api/contacts", {
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify(input),
						});
						if (!response.ok) throw Error(`POST ${response.status}`);
					},
					{
						sessionId: current.sessionId,
						storeId: "esquina",
						operationId: reference,
						data: {
							reference,
							phone: "11900000001",
							contactName: "QA",
							message: "Verificar atualização entre dispositivos.",
						},
					},
				);
				await expect(
					admin.getByRole("row").filter({ hasText: reference }),
				).toBeVisible({ timeout: 15000 });
				console.log(`SSE minute ${minute + 1}/3 passed`);
			}
			return { durationMinutes: 3 };
		},
	);
	await reset("examples");
	for (const [i, page] of [store, courier, admin].entries()) {
		await page.goto(urls[["loja", "entregador", "admin"][i]]);
		await ready(page);
		await page.screenshot({
			path: `${output}/${["loja", "entregador", "admin"][i]}.png`,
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
				urls,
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
