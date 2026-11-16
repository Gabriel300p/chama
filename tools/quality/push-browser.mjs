import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { generateVAPIDKeys } from "web-push";
import { ContactStore } from "../../packages/mock/src/store.ts";
import { createContactServer } from "../../apps/api/src/server.ts";

const output =
	process.env.CHAMA_PUSH_QA_OUTPUT ?? "docs/evidence/courier-push/browser";
await mkdir(output, { recursive: true });
let clock = Date.now();
const deliveries = [];
const store = new ContactStore([]);
const app = createContactServer({
	store,
	publicMode: true,
	allowedOrigins: ["http://127.0.0.1:51937"],
	now: () => clock,
	push: {
		publicKey: generateVAPIDKeys().publicKey,
		send: async (_subscription, payload) => {
			deliveries.push(payload);
		},
	},
});
await new Promise((resolve) => app.server.listen(0, "127.0.0.1", resolve));
const preview = spawn(process.execPath, ["tools/portfolio/preview.mjs"], {
	env: {
		...process.env,
		CHAMA_PORTFOLIO_API_PORT: String(app.server.address().port),
		CHAMA_PORTFOLIO_PREVIEW_PORT: "51937",
	},
	stdio: ["ignore", "pipe", "inherit"],
});
const origin = "http://127.0.0.1:51937";
const report = {
	scope:
		"Browser → API → in-memory delivery adapter; real Service Worker. Push subscription and provider delivery are controlled, not a physical-device test.",
	checks: [],
	axe: [],
	errors: [],
};
let browser;
async function check(name, run) {
	if (
		process.env.CHAMA_PUSH_CHECK &&
		!new RegExp(process.env.CHAMA_PUSH_CHECK).test(name)
	)
		return;
	await run();
	report.checks.push(name);
	console.log(`PASS ${name}`);
}
async function axe(page, label) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	report.axe.push({
		label,
		violations: result.violations.map(({ id, nodes }) => ({
			id,
			nodes: nodes.map((node) => node.target),
		})),
	});
	assert.equal(
		result.violations.length,
		0,
		`Axe ${label}: ${JSON.stringify(report.axe.at(-1))}`,
	);
}
async function fakeSubscription(context, denied = false) {
	await context.addInitScript(
		({ denied }) => {
			Object.defineProperty(Notification, "permission", {
				get: () => (denied ? "denied" : "granted"),
			});
			Notification.requestPermission = async () =>
				denied ? "denied" : "granted";
			let subscription = null;
			PushManager.prototype.getSubscription = async () => subscription;
			PushManager.prototype.subscribe = async (options) => {
				subscription = {
					options,
					toJSON: () => ({
						endpoint: "https://fcm.googleapis.com/fcm/send/browser-controlled",
						keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
					}),
					unsubscribe: async () => {
						subscription = null;
						return true;
					},
				};
				return subscription;
			};
		},
		{ denied },
	);
}
try {
	for (let attempt = 0; attempt < 50; attempt += 1) {
		if (
			await fetch(`${origin}/api/health`)
				.then((response) => response.ok)
				.catch(() => false)
		)
			break;
		await delay(100);
	}
	browser = await chromium.launch({
		executablePath:
			process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
		chromiumSandbox: true,
	});
	const pcContext = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	const phoneContext = await browser.newContext({
		viewport: { width: 390, height: 844 },
		locale: "pt-BR",
		permissions: ["notifications"],
		reducedMotion: "reduce",
	});
	await fakeSubscription(phoneContext);
	for (const context of [pcContext, phoneContext])
		context.on("page", (page) =>
			page.on("pageerror", (error) => report.errors.push(error.message)),
		);
	const pc = await pcContext.newPage();
	const phone = await phoneContext.newPage();
	let link;
	await check(
		"PC courier creates one-use invitation and renders QR + copyable link",
		async () => {
			await pc.goto(`${origin}/loja/`);
			await expect(
				pc.getByRole("button", { name: "Conectar entregador" }),
			).toHaveCount(0);
			await pc.goto(`${origin}/entregador/`);
			await pc.getByRole("button", { name: "QR Code", exact: true }).click();
			const input = pc.getByRole("textbox", { name: "Link do convite" });
			await input.waitFor();
			link = await input.inputValue();
			assert.ok(link.startsWith(`${origin}/entregador/`));
			assert.match(link, /#convite=[a-f0-9]{48}$/);
			await expect(
				pc.locator("svg").filter({
					has: pc.locator("title", { hasText: "Convite para conectar" }),
				}),
			).toBeVisible();
			await axe(pc, "invitation desktop");
			await pc.screenshot({ path: `${output}/invite-1440.png` });
			await pc.getByRole("button", { name: "Fechar", exact: true }).click();
			await pc.goto(`${origin}/loja/`);
		},
	);
	await check(
		"separate phone context opens invitation; activation is explicit and service worker scoped",
		async () => {
			await phone.goto(link);
			await expect(
				phone.getByRole("dialog", { name: "O Chama vai com você" }),
			).toBeVisible();
			assert.ok(!phone.url().includes("convite="));
			assert.equal(deliveries.length, 0);
			await axe(phone, "activation mobile");
			await phone
				.getByRole("button", { name: "Ativar notificações", exact: true })
				.click();
			await expect(
				phone.getByText("Avisos ativados neste aparelho", { exact: true }),
			).toBeVisible();
			const worker = await phone.evaluate(async () => {
				const registration = await navigator.serviceWorker.ready;
				return {
					scope: registration.scope,
					script: registration.active.scriptURL,
				};
			});
			assert.equal(worker.scope, `${origin}/entregador/`);
			assert.equal(worker.script, `${origin}/entregador/sw.js`);
			await axe(phone, "activated mobile");
			await phone.screenshot({ path: `${output}/activated-390.png` });
			await phone.getByRole("button", { name: "Fechar", exact: true }).click();
		},
	);
	let contact;
	await check(
		"Loja form → shared API → toast, inbox and one push without personal data",
		async () => {
			await pc
				.getByRole("textbox", { name: "Referência do pedido" })
				.fill("PUSH-2088");
			await pc
				.getByRole("textbox", { name: "O que precisa combinar?" })
				.fill("Observação privada: retorno pela entrada lateral.");
			await pc
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect.poll(() => deliveries.length).toBe(1);
			assert.match(deliveries[0].body, /PUSH-2088/);
			assert.ok(!JSON.stringify(deliveries[0]).includes("Observação privada"));
			contact = store.list()[0];
			assert.equal(contact.status, "pending");
			await expect(phone.locator(".hero-stage")).toContainText("PUSH-2088");
			await expect(phone.locator(".notification-toast-layer")).toHaveAttribute(
				"data-phase",
				"visible",
			);
			await expect(phone.locator(".notification-toast")).toHaveCount(0, {
				timeout: 5000,
			});
			await phone.getByRole("button", { name: /Notificações,/ }).click();
			await expect(phone.locator(".notice-list")).toContainText("PUSH-2088");
			await axe(phone, "inbox mobile");
			await phone.getByRole("button", { name: "Fechar notificações" }).click();
		},
	);
	await check(
		"push URL selects the card without confirmation; server schedules one reminder",
		async () => {
			const url = new URL(`${origin}/entregador/`);
			url.searchParams.set("contact", contact.id);
			url.searchParams.set("operation", store.sessionId);
			url.searchParams.set("participant", "esquina");
			await phone.goto(url.href);
			await expect(phone.locator(".hero-stage")).toContainText("PUSH-2088");
			assert.equal(store.list()[0].status, "pending");
			store.settings.setAttentionMinutes(1);
			clock = Date.now() + 61000;
			await app.notifications.sweep();
			await app.notifications.sweep();
			assert.equal(deliveries.length, 2);
			assert.match(deliveries[1].title, /aguarda/);
			await phone.getByRole("slider").focus();
			await phone.keyboard.press("Enter");
			await expect.poll(() => store.list()[0].status).toBe("attended");
			clock += 61000;
			await app.notifications.sweep();
			assert.equal(deliveries.length, 2);
		},
	);
	await check(
		"confirmed and expired push links show current state and do not auto-confirm",
		async () => {
			const oldSession = store.sessionId;
			await phone.reload();
			await expect(phone.locator(".contact-timeline")).toBeVisible();
			await phone.screenshot({ path: `${output}/confirmed-390.png` });
			const reset = await pc.request.post(`${origin}/api/demo/reset`, {
				data: { sessionId: oldSession, mode: "empty" },
			});
			assert.equal(reset.status(), 200);
			await phone.goto(
				`${origin}/entregador/?contact=${contact.id}&operation=${oldSession}`,
			);
			await expect(
				phone.getByText(
					/Este aviso pertence a uma demonstração que já terminou/,
				),
			).toBeVisible();
		},
	);
	await check(
		"permission refusal preserves the invitation and leaves the app usable",
		async () => {
			const invitation = app.notifications.invite("esquina", store.sessionId);
			const context = await browser.newContext({
				viewport: { width: 390, height: 844 },
				reducedMotion: "reduce",
			});
			await fakeSubscription(context, true);
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/#convite=${invitation.token}`);
			await page
				.getByRole("button", { name: "Ativar notificações", exact: true })
				.click();
			await expect(
				page.getByText(/Os avisos não foram permitidos/),
			).toBeVisible();
			assert.ok(app.notifications.redeem(invitation.token));
			await page.getByRole("button", { name: "Fechar", exact: true }).click();
			await expect(
				page.getByRole("button", { name: /Notificações,/ }),
			).toBeVisible();
			await context.close();
		},
	);
	await check(
		"iPhone browser explains installation before requesting permission",
		async () => {
			const invitation = app.notifications.invite("esquina", store.sessionId);
			const context = await browser.newContext({
				viewport: { width: 390, height: 844 },
				userAgent:
					"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
				reducedMotion: "reduce",
			});
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/#convite=${invitation.token}`);
			await expect(
				page.getByText("Primeiro, adicione à tela inicial"),
			).toBeVisible();
			await expect(
				page.getByRole("button", { name: "Ativar notificações", exact: true }),
			).toBeDisabled();
			await axe(page, "iPhone installation instructions");
			await page.screenshot({ path: `${output}/iphone-instructions-390.png` });
			await context.close();
		},
	);
	assert.deepEqual(report.errors, []);
} finally {
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	if (browser) await browser.close();
	preview.kill("SIGTERM");
	await app.close();
}
