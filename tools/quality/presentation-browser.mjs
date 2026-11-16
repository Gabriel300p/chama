import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const publicMode = process.env.CHAMA_PRESENTATION_PUBLIC === "true";
const origins = publicMode
	? {
			loja: "https://chama-loja.vercel.app",
			entregador: "https://chama-entregador.vercel.app",
			admin: "https://chama-admin.vercel.app",
		}
	: {
			loja: "http://127.0.0.1:51850",
			entregador: "http://127.0.0.1:51851",
			admin: "http://127.0.0.1:51852",
		};
const api = publicMode ? `${origins.loja}/api` : "http://127.0.0.1:4336/api";
const output = process.env.CHAMA_PRESENTATION_OUTPUT ?? "output/presentation";
await mkdir(output, { recursive: true });
const report = {
	startedAt: new Date().toISOString(),
	publicMode,
	checks: [],
	errors: [],
};
const get = async (path) => {
	const r = await fetch(api + path);
	assert.equal(r.status, 200);
	return r.json();
};
const clean = async () => {
	const state = await get("/contacts");
	const r = await fetch(`${api}/demo/reset`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ sessionId: state.sessionId, mode: "examples" }),
	});
	assert.equal(r.status, 200);
	return r.json();
};
const baseline = await get("/contacts");
assert.equal(baseline.contacts.length, 60);
assert(baseline.contacts.every((c) => c.status === "attended"));
assert(!baseline.contacts.some((c) => c.reference.startsWith("QA-")));
const browser = await chromium.launch({
	executablePath: "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
let dirty = false;
try {
	const pages = {};
	for (const [name, origin] of Object.entries(origins)) {
		const context = await browser.newContext({
			locale: "pt-BR",
			viewport: { width: name === "entregador" ? 390 : 1440, height: 1000 },
			reducedMotion: "reduce",
		});
		const page = await context.newPage();
		page.on("pageerror", (e) => report.errors.push(e.message));
		pages[name] = page;
		await page.goto(
			origin + (name === "admin" ? "/contatos" : "/?participant=central"),
		);
	}
	const { loja: shop, entregador: courier, admin } = pages;
	await courier.getByRole("button", { name: "Agora não", exact: true }).click();
	await expect(admin.locator("body")).toContainText("2085");
	report.checks.push(
		"Initial shared operation: sixty completed contacts, no pending requests or QA",
	);
	const reference = `QA-PRESENTATION-${Date.now().toString(36).toUpperCase()}`;
	async function create(ref) {
		await shop.goto(`${origins.loja}/?participant=central`);
		await shop.getByRole("textbox", { name: "Referência do pedido" }).fill(ref);
		await shop
			.getByRole("textbox", { name: "O que precisa combinar?" })
			.fill("Teste da preparação para apresentação.");
		await shop
			.getByRole("button", { name: "Revisar solicitação", exact: true })
			.click();
		dirty = true;
		const [r] = await Promise.all([
			shop.waitForResponse(
				(r) =>
					r.url().endsWith("/api/contacts") && r.request().method() === "POST",
			),
			shop
				.getByRole("button", { name: "Confirmar e pedir retorno", exact: true })
				.click(),
		]);
		assert.equal(r.status(), 201);
		return (await r.json()).contact;
	}
	const created = await create(reference);
	assert.equal(created.status, "pending");
	await courier.getByRole("button", { name: /Notificações,/ }).click();
	await courier.locator(`.notice-row[data-contact-id="${created.id}"]`).click();
	await expect(courier.locator('.cd-card[data-top="1"]')).toContainText(
		reference,
	);
	await expect(admin.locator("body")).toContainText(reference);
	await shop.reload();
	assert.equal((await get("/contacts")).sessionId, baseline.sessionId);
	assert.equal(
		(await get("/contacts")).contacts.find((c) => c.id === created.id).status,
		"pending",
	);
	report.checks.push(
		"Loja creation propagates to Entregador/Admin; reload preserves pending request",
	);
	await courier.getByRole("slider").focus();
	await courier.keyboard.press("Enter");
	await expect
		.poll(
			async () =>
				(await get("/contacts")).contacts.find((c) => c.id === created.id)
					.status,
		)
		.toBe("attended");
	report.checks.push("New requests require explicit courier confirmation");
	const second = await create(`${reference}-2`);
	assert.equal(second.status, "pending");
	await admin.goto(`${origins.admin}/configuracoes`);
	await admin.getByRole("button", { name: "Reiniciar…", exact: true }).click();
	const dialog = admin.getByRole("dialog", {
		name: "Reiniciar dados da plataforma?",
	});
	await expect(
		dialog.getByRole("radio", { name: "Restaurar exemplos", exact: true }),
	).toBeChecked();
	await expect(
		dialog.getByRole("radio", { name: "Começar vazio", exact: true }),
	).toBeVisible();
	await expect(dialog).toContainText("sem pendências");
	await expect(dialog).toContainText("todas as pessoas");
	const [reset] = await Promise.all([
		admin.waitForResponse(
			(r) =>
				r.url().endsWith("/api/demo/reset") && r.request().method() === "POST",
		),
		dialog
			.getByRole("button", { name: "Restaurar exemplos", exact: true })
			.click(),
	]);
	assert.equal(reset.status(), 200);
	await expect
		.poll(async () => (await get("/contacts")).contacts.length)
		.toBe(60);
	const restored = await get("/contacts");
	assert(restored.contacts.every((c) => c.status === "attended"));
	assert(restored.contacts.every((c) => !c.reference.startsWith("QA-")));
	assert.notEqual(restored.sessionId, baseline.sessionId);
	for (const origin of Object.values(origins)) {
		const r = await fetch(`${origin}/api/contacts`);
		const d = await r.json();
		assert.deepEqual(d, restored);
	}
	const { settings } = await get("/settings");
	assert.equal(settings.attentionMinutes, 15);
	assert(settings.stores.every((s) => !s.paused && s.reason === null));
	await expect(
		courier.locator(`.notice-row[data-contact-id="${second.id}"]`),
	).toHaveCount(0);
	await expect(courier.locator('.cd-card[data-top="1"]')).toHaveCount(0);
	await shop.getByRole("link", { name: "Meus contatos", exact: true }).click();
	await expect(
		shop.getByRole("row").filter({ hasText: reference }),
	).toHaveCount(0);
	await admin.goto(`${origins.admin}/contatos`);
	await expect(
		admin.getByRole("row").filter({ hasText: reference }),
	).toHaveCount(0);
	report.checks.push(
		"Admin restores completed history by default; all apps remove pending and completed QA records; defaults restored",
	);
	const push = await get("/push/configuration");
	assert.equal(push.enabled, true);
	report.pushEnabled = true;
	report.finalContacts = 60;
	report.finalPending = 0;
	report.qaRecords = 0;
	dirty = false;
	await courier.screenshot({ path: `${output}/courier-ready.png` });
	await admin.screenshot({ path: `${output}/admin-ready.png` });
	await shop.screenshot({ path: `${output}/shop-ready.png` });
	assert.deepEqual(report.errors, []);
	report.passed = true;
} finally {
	if (dirty) {
		await clean();
		report.finallyRestored = true;
	}
	await browser.close();
	await writeFile(
		`${output}/browser-${publicMode ? "public" : "local"}.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	console.log(JSON.stringify(report));
}
