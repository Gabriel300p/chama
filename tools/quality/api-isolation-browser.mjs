import assert from "node:assert/strict";
import { createECDH, randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const out = "docs/evidence/chama-api-isolation";
await mkdir(out, { recursive: true });
const shopOrigin = "https://chama-loja.vercel.app",
	courierOrigin = "https://chama-entregador.vercel.app",
	adminOrigin = "https://chama-admin.vercel.app";
const snapshot = async () => {
	const r = await fetch(`${shopOrigin}/api/contacts`);
	assert.equal(r.status, 200);
	return r.json();
};
const reference = `QA-ISOLATION-${Date.now().toString(36).toUpperCase()}`;
const report = {
	checkedAt: new Date().toISOString(),
	reference,
	checks: [],
	pageErrors: [],
	physicalPushDeliveryVerified: false,
};
const before = await snapshot();
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
let contact;
try {
	const courierContext = await browser.newContext({
		viewport: { width: 390, height: 844 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	const shopContext = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	const adminContext = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	for (const ctx of [courierContext, shopContext, adminContext])
		ctx.on("page", (p) =>
			p.on("pageerror", (e) => report.pageErrors.push(e.message)),
		);
	const courier = await courierContext.newPage(),
		shop = await shopContext.newPage(),
		admin = await adminContext.newPage();
	await courier.goto(`${courierOrigin}/?participant=central`);
	await courier.getByRole("button", { name: "Agora não", exact: true }).click();
	await admin.goto(`${adminOrigin}/contatos`);
	await shop.goto(`${shopOrigin}/?participant=central`);
	await shop
		.getByRole("textbox", { name: "Referência do pedido" })
		.fill(reference);
	await shop
		.getByRole("textbox", { name: "O que precisa combinar?" })
		.fill("Validação da API isolada: combinar a entrada lateral.");
	await shop
		.getByRole("button", { name: "Revisar solicitação", exact: true })
		.click();
	const request = shop.waitForResponse(
		(r) => r.url().endsWith("/api/contacts") && r.request().method() === "POST",
	);
	request.catch(() => {});
	await shop
		.getByRole("button", { name: "Confirmar e pedir retorno", exact: true })
		.click();
	const response = await request;
	assert.equal(response.status(), 201);
	contact = (await response.json()).contact;
	assert.equal(contact.reference, reference);
	await courier.getByRole("button", { name: /Notificações,/ }).click();
	const row = courier.locator(`.notice-row[data-contact-id="${contact.id}"]`);
	await expect(row).toContainText(reference);
	await row.click();
	await expect(courier.locator('.cd-card[data-top="1"]')).toContainText(
		reference,
	);
	await expect(admin.locator("body")).toContainText(reference);
	assert.equal(
		(await snapshot()).contacts.find((c) => c.id === contact.id).status,
		"pending",
	);
	report.checks.push(
		"Loja form → public API → SSE → Entregador and Admin; viewing remains pending",
	);
	await courier.getByRole("slider").focus();
	await courier.keyboard.press("Enter");
	await expect
		.poll(
			async () =>
				(await snapshot()).contacts.find((c) => c.id === contact.id).status,
		)
		.toBe("attended");
	await shop.getByRole("link", { name: "Meus contatos", exact: true }).click();
	await shop
		.getByRole("textbox", { name: "Buscar pedido ou mensagem" })
		.fill(reference);
	await expect(
		shop.getByRole("row").filter({ hasText: reference }),
	).toContainText(/confirmada/i);
	await expect(
		admin.getByRole("row").filter({ hasText: reference }),
	).toContainText(/atendid|confirmad/i);
	report.checks.push("Explicit courier confirmation → API → Loja and Admin");
	const after = await snapshot();
	assert(
		before.contacts.every((old) => after.contacts.some((c) => c.id === old.id)),
	);
	report.previousContactsPreserved = before.contacts.length;
	report.createdContact = { id: contact.id, status: "attended" };
	await courier.screenshot({ path: `${out}/public-courier.png` });
	await admin.screenshot({ path: `${out}/public-admin.png` });
	// Exercise actual recovery contracts against the isolated API. Native PushManager
	// is substituted; this proves relinking, not delivery to a physical device.
	const recovery = await browser.newContext({
		permissions: ["notifications"],
		serviceWorkers: "allow",
	});
	const ec = createECDH("prime256v1");
	ec.generateKeys();
	const subscription = {
		endpoint: "https://fcm.googleapis.com/fcm/send/isolation-test-only",
		keys: {
			p256dh: ec.getPublicKey().toString("base64url"),
			auth: randomBytes(16).toString("base64url"),
		},
	};
	const config = await fetch(
		"http://127.0.0.1:4336/api/push/configuration",
	).then((r) => r.json());
	await recovery.addInitScript(
		({ config, subscription }) => {
			localStorage.setItem(
				"chama-push-device-v1",
				JSON.stringify({
					token: "a".repeat(48),
					sessionId: config.sessionId,
					expiresAt: Date.now() + 3600000,
					courierId: "rafael",
					participant: "central",
				}),
			);
			PushManager.prototype.getSubscription = async () => ({
				options: {},
				toJSON: () => subscription,
			});
		},
		{ config, subscription },
	);
	const paths = [];
	await recovery.route("**/api/**", async (route) => {
		const url = new URL(route.request().url());
		paths.push(url.pathname);
		if (url.pathname === "/api/events")
			return route.fulfill({
				status: 200,
				contentType: "text/event-stream",
				body: `event: changed\ndata: ${JSON.stringify({ sessionId: config.sessionId, revision: 0 })}\n\n`,
			});
		const response = await route.fetch({
			url: `http://127.0.0.1:4336${url.pathname}${url.search}`,
		});
		return route.fulfill({ response });
	});
	const recovering = await recovery.newPage();
	await recovering.goto(`${courierOrigin}/?participant=central`);
	await expect
		.poll(async () =>
			recovering.evaluate(
				() =>
					JSON.parse(localStorage.getItem("chama-push-device-v1"))?.token !==
					"a".repeat(48),
			),
		)
		.toBe(true);
	await expect.poll(() => paths.includes("/api/push/subscribe")).toBe(true);
	const device = await recovering.evaluate(() =>
		JSON.parse(localStorage.getItem("chama-push-device-v1")),
	);
	const auth = { Authorization: `Bearer ${device.token}` };
	await expect
		.poll(async () => {
			const r = await fetch("http://127.0.0.1:4336/api/push/device", {
				headers: auth,
			});
			return (await r.json()).subscribed;
		})
		.toBe(true);
	await fetch("http://127.0.0.1:4336/api/push/unsubscribe", {
		method: "POST",
		headers: { ...auth, "Content-Type": "application/json" },
		body: "{}",
	});
	report.checks.push(
		"Expired in-memory push device → automatic invitation/redeem/subscription recovery (browser push substituted, isolated API)",
	);
	report.pushRecoveryWithBrowserSubstitution = true;
	assert.deepEqual(report.pageErrors, []);
} catch (e) {
	report.failure = e.message;
	console.error(e.message);
	throw e;
} finally {
	await browser.close();
	await writeFile(
		`${out}/browser.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	console.log(JSON.stringify(report));
}
