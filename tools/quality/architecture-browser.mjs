import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { chooseFilter } from "./admin-controls.mjs";

const cdp = process.env.CHAMA_QA_CDP;
const apiOrigin = process.env.CHAMA_QA_API_ORIGIN;
if (!cdp || !apiOrigin)
	throw new Error(
		"Set CHAMA_QA_CDP and CHAMA_QA_API_ORIGIN for the isolated browser/API.",
	);
if (!["127.0.0.1", "localhost"].includes(new URL(apiOrigin).hostname))
	throw new Error(
		"This reset-based regression requires an isolated loopback API.",
	);
const firstPort = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49420);
const origins = Object.fromEntries(
	["loja", "entregador", "admin", "docs", "marca"].map((name, i) => [
		name,
		`http://127.0.0.1:${firstPort + i}`,
	]),
);
const output = process.env.CHAMA_QA_OUTPUT ?? "output/architecture/browser";
await mkdir(output, { recursive: true });
const browser = await chromium.connectOverCDP(cdp, {
	artifactsDir: process.env.CHAMA_QA_BROWSER_ARTIFACTS,
	isLocal: true,
	noDefaults: true,
});
const contexts = [];
const errors = [];
const checks = [];
const api = async (path, input) => {
	const response = await fetch(
		`${apiOrigin}/api${path}`,
		input === undefined
			? { headers: { "X-Chama-Protocol": "2" } }
			: {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						"X-Chama-Protocol": "2",
					},
					body: JSON.stringify(input),
				},
	);
	assert.equal(response.ok, true, `${path}: ${response.status}`);
	return response.json();
};
const pageFor = async (app, width = 1440) => {
	const context = await browser.newContext({
		viewport: { width, height: 1000 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	contexts.push(context);
	const page = await context.newPage();
	page.setDefaultTimeout(10000);
	page.on("pageerror", (error) => errors.push({ app, message: error.message }));
	await page.goto(origins[app]);
	return page;
};
const check = async (name, run) => {
	const start = Date.now();
	try {
		await run();
		checks.push({ name, passed: true, elapsedMs: Date.now() - start });
		console.log(`PASS ${name}`);
	} catch (error) {
		checks.push({ name, passed: false, error: error.message });
		throw error;
	}
};
let store, courier, admin, docs, marca;
const reference = "ARQ-1701";
try {
	[store, courier, admin, docs, marca] = await Promise.all([
		pageFor("loja"),
		pageFor("entregador", 390),
		pageFor("admin"),
		pageFor("docs"),
		pageFor("marca", 390),
	]);
	await check("reset confirmado pela UI reconcilia os três apps", async () => {
		await admin.goto(`${origins.admin}/configuracoes`);
		await admin
			.getByRole("button", { name: "Reiniciar…", exact: true })
			.click();
		const dialog = admin.getByRole("dialog");
		await dialog
			.getByRole("radio", { name: "Começar vazio", exact: true })
			.check();
		await dialog
			.getByRole("button", { name: "Limpar dados", exact: true })
			.click();
		await expect
			.poll(async () => (await api("/contacts")).contacts.length)
			.toBe(0);
		await expect(dialog).toHaveCount(0);
		await expect(
			courier.getByRole("heading", {
				name: "Por aqui, tudo em dia.",
				exact: true,
			}),
		).toBeVisible();
	});
	await check(
		"máscara, revisão e envio preservam o contato e atualizam HTTP/SSE",
		async () => {
			await store.getByLabel("Referência do pedido").fill(reference);
			await store
				.getByLabel("O que precisa combinar?")
				.fill("Conferir a entrada lateral com a portaria.");
			const phone = store.getByLabel("Telefone com DDD");
			if (!(await phone.isVisible()))
				await store
					.getByRole("button", { name: /Contato para retorno/ })
					.click();
			await phone.fill("11912345678");
			await expect(phone).toHaveValue("(11) 91234-5678");
			await store
				.getByRole("button", { name: "Revisar solicitação", exact: true })
				.click();
			await expect(
				store.getByRole("heading", {
					name: "Tudo certo para chamar?",
					exact: true,
				}),
			).toBeVisible();
			await store
				.getByRole("button", { name: "Confirmar e pedir retorno", exact: true })
				.click();
			await expect
				.poll(async () =>
					(await api("/contacts")).contacts.map((c) => c.reference),
				)
				.toContain(reference);
			const contact = (await api("/contacts")).contacts.find(
				(c) => c.reference === reference,
			);
			assert.equal(contact.phone, "11912345678");
			assert.equal(contact.status, "pending");
			await expect(
				courier.getByText(reference, { exact: false }).first(),
			).toBeVisible();
			await admin.goto(`${origins.admin}/contatos`);
			await expect(
				admin.getByRole("row").filter({ hasText: reference }),
			).toBeVisible();
		},
	);
	await check("filtros e CSV mantêm o conjunto consultado", async () => {
		await admin
			.getByRole("textbox", { name: "Buscar pedido ou mensagem", exact: true })
			.fill(reference);
		await chooseFilter(admin, "Loja", "Z Deli");
		await expect(
			admin.getByRole("row").filter({ hasText: reference }),
		).toBeVisible();
		const downloaded = admin.waitForEvent("download");
		await admin
			.getByRole("button", { name: "Exportar CSV", exact: true })
			.click();
		const download = await downloaded;
		const destination = `${output}/${download.suggestedFilename()}`;
		await download.saveAs(destination);
		const csv = await readFile(destination, "utf8");
		assert.ok(csv.includes(reference));
		assert.ok(csv.includes("Z Deli"));
		assert.ok(csv.includes("Aguardando retorno"));
		assert.ok(!csv.includes("11912345678"), "hidden phone is not exported");
	});
	await check(
		"confirmação por teclado atualiza histórico e preserva foco",
		async () => {
			const confirm = courier.getByRole("slider", {
				name: new RegExp(
					`^Registrar resultado do contato do pedido ${reference}`,
				),
			});
			await confirm.focus();
			await confirm.press("Enter");
			await courier
				.getByRole("combobox", { name: /Resultado do contato/ })
				.selectOption("contact_made");
			await courier
				.getByRole("button", { name: "Registrar", exact: true })
				.click();
			await expect
				.poll(async () => (await api("/contacts")).contacts[0].status)
				.toBe("attended");
			await expect(
				courier.getByRole("heading", {
					name: "Por aqui, tudo em dia.",
					exact: true,
				}),
			).toBeVisible();
			await expect
				.poll(() => courier.evaluate(() => document.activeElement?.tagName))
				.not.toBe("BODY");
			await expect(
				admin.getByRole("row").filter({ hasText: reference }),
			).toContainText("Retorno informado");
		},
	);
	await check(
		"salvar e descartar configurações usam o mesmo contrato",
		async () => {
			await admin.goto(`${origins.admin}/configuracoes`);
			const minutes = admin.getByRole("spinbutton", {
				name: "Tempo de atenção, em minutos",
				exact: true,
			});
			await minutes.fill("22");
			await admin
				.getByRole("button", { name: "Descartar", exact: true })
				.click();
			await expect(minutes).toHaveValue("15");
			await minutes.fill("20");
			await admin
				.getByRole("button", { name: "Salvar tempo de atenção", exact: true })
				.click();
			await expect
				.poll(async () => (await api("/settings")).settings.attentionMinutes)
				.toBe(20);
		},
	);
	await check(
		"rotas diretas, redirects e temas da Central continuam disponíveis",
		async () => {
			await docs.goto(`${origins.docs}/brand/cores`);
			await expect(docs).toHaveURL(/\/brand\/identidade#cores$/);
			await docs.goto(`${origins.docs}/components/input`);
			const theme = docs.getByRole("switch", {
				name: "Tema escuro",
				exact: true,
			});
			await theme.click();
			await expect(theme).toHaveAttribute("aria-checked", "true");
			await expect
				.poll(() =>
					docs.evaluate(() =>
						getComputedStyle(document.documentElement)
							.getPropertyValue("--foreground")
							.trim()
							.toLowerCase(),
					),
				)
				.toBe("#f2f1ef");
			await docs.screenshot({
				path: `${output}/central-dark.png`,
				fullPage: true,
				animations: "disabled",
			});
			for (const route of [
				"/engineering/loja",
				"/engineering/entregador",
				"/engineering/admin",
				"/engineering/architecture",
				"/product/backlog",
			]) {
				await docs.goto(origins.docs + route);
				await expect(docs.locator("main h1").first()).toBeVisible();
				await expect(
					docs.getByText("Página não encontrada", { exact: true }),
				).toHaveCount(0);
			}
		},
	);
	await check("Marca e PWA preservam assets e downloads", async () => {
		const manifest = await (
			await fetch(`${origins.entregador}/manifest.webmanifest`)
		).json();
		assert.ok(manifest.icons.length >= 2);
		const worker = await fetch(`${origins.entregador}/sw.js`);
		assert.equal(worker.status, 200);
		assert.ok((await worker.text()).includes("push"));
		const links = await marca
			.locator("a[download]")
			.evaluateAll((nodes) => nodes.map((n) => n.href));
		assert.ok(links.length > 0);
		for (const href of links) assert.equal((await fetch(href)).status, 200);
		assert.equal(
			await marca.evaluate(
				() => document.documentElement.scrollWidth > innerWidth,
			),
			false,
		);
	});
	await check(
		"duplicidade exige confirmação e permite voltar sem perder os dados",
		async () => {
			await admin.goto(`${origins.admin}/configuracoes`);
			await admin
				.getByRole("button", { name: "Reiniciar…", exact: true })
				.click();
			const reset = admin.getByRole("dialog");
			await reset
				.getByRole("radio", { name: "Começar vazio", exact: true })
				.check();
			await reset
				.getByRole("button", { name: "Limpar dados", exact: true })
				.click();
			await expect
				.poll(async () => (await api("/contacts")).contacts.length)
				.toBe(0);
			await store.goto(origins.loja);
			const prepare = async () => {
				const compose = store.getByRole("button", {
					name: "Nova solicitação",
					exact: true,
				});
				if (!(await store.getByLabel("Referência do pedido").isVisible()))
					await compose.click();
				await store.getByLabel("Referência do pedido").fill("DUP-1701");
				await store
					.getByLabel("O que precisa combinar?")
					.fill("Conferir o acesso lateral da loja.");
				await store.getByLabel("Telefone com DDD").fill("11912345678");
				await store
					.getByRole("button", { name: "Revisar solicitação", exact: true })
					.click();
				await store
					.getByRole("button", {
						name: "Confirmar e pedir retorno",
						exact: true,
					})
					.click();
			};
			await prepare();
			await expect
				.poll(async () => (await api("/contacts")).contacts.length)
				.toBe(1);
			await prepare();
			const dialog = store.getByRole("dialog", {
				name: "Já existe uma solicitação pendente",
				exact: true,
			});
			await expect(dialog).toBeVisible();
			await dialog.getByRole("button", { name: "Voltar", exact: true }).click();
			await store
				.getByRole("button", { name: "Editar dados", exact: true })
				.click();
			await expect(store.getByLabel("Referência do pedido")).toHaveValue(
				"DUP-1701",
			);
			await expect(store.getByLabel("Telefone com DDD")).toHaveValue(
				"(11) 91234-5678",
			);
			await store
				.getByRole("button", { name: "Revisar solicitação", exact: true })
				.click();
			await store
				.getByRole("button", { name: "Confirmar e pedir retorno", exact: true })
				.click();
			await dialog
				.getByRole("button", { name: "Enviar novamente", exact: true })
				.click();
			await expect
				.poll(async () => (await api("/contacts")).contacts.length)
				.toBe(2);
		},
	);
	await check(
		"falha de envio preserva a revisão e a nova tentativa cria um único registro",
		async () => {
			const compose = store.getByRole("button", {
				name: "Nova solicitação",
				exact: true,
			});
			if (!(await store.getByLabel("Referência do pedido").isVisible()))
				await compose.click();
			await store.getByLabel("Referência do pedido").fill("RETRY-1701");
			await store
				.getByLabel("O que precisa combinar?")
				.fill("Confirmar os dados depois da reconexão.");
			await store
				.getByRole("button", { name: "Revisar solicitação", exact: true })
				.click();
			await store.route("**/api/contacts", async (route) => {
				if (route.request().method() === "POST") await route.abort("failed");
				else await route.continue();
			});
			await store
				.getByRole("button", { name: "Confirmar e pedir retorno", exact: true })
				.click();
			await expect(
				store
					.getByRole("alert")
					.filter({ hasText: "Seus dados foram mantidos" }),
			).toBeVisible();
			assert.equal(
				(await api("/contacts")).contacts.filter(
					(c) => c.reference === "RETRY-1701",
				).length,
				0,
			);
			await store.unroute("**/api/contacts");
			await store
				.getByRole("button", { name: "Confirmar e pedir retorno", exact: true })
				.click();
			await expect
				.poll(
					async () =>
						(await api("/contacts")).contacts.filter(
							(c) => c.reference === "RETRY-1701",
						).length,
				)
				.toBe(1);
		},
	);
	await check(
		"exemplos restaurados sem pendências e sem erros JavaScript",
		async () => {
			await admin
				.getByRole("button", { name: "Reiniciar…", exact: true })
				.click();
			await admin
				.getByRole("dialog")
				.getByRole("button", { name: "Restaurar exemplos", exact: true })
				.click();
			await expect
				.poll(async () => (await api("/contacts")).contacts.length)
				.toBe(60);
			assert.ok(
				(await api("/contacts")).contacts.every((c) => c.status === "attended"),
			);
			assert.deepEqual(errors, []);
		},
	);
} catch (error) {
	for (const [name, page] of Object.entries({
		store,
		courier,
		admin,
		docs,
		marca,
	}))
		if (page)
			await page
				.screenshot({
					path: `${output}/failure-${name}.png`,
					fullPage: true,
					animations: "disabled",
				})
				.catch(() => {});
	process.exitCode = 1;
	console.error(error.message);
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify(
			{ origins, apiOrigin, browser: browser.version(), checks, errors },
			null,
			2,
		),
	);
	for (const context of contexts) await context.close();
	await browser.close();
}
