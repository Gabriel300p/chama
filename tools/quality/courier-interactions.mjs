import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { generateVAPIDKeys } from "web-push";
import { createContactServer } from "../../apps/api/src/server.ts";
import { ContactStore } from "../../packages/mock/src/store.ts";

const output =
	process.env.CHAMA_PUSH_QA_OUTPUT ??
	"docs/evidence/courier-push/minimal-drawers";
await mkdir(output, { recursive: true });
const origin = "http://127.0.0.1:51937";
const referenceTime = Date.now();
let clock = referenceTime;
function contact(id, status, minutes) {
	return {
		id,
		reference: id,
		storeId: "esquina",
		courierId: "rafael",
		store: "Z Deli",
		courier: "Gabriel",
		phone: "11900000001",
		contactName: "Marina",
		message: "Combinar a entrada lateral.",
		status,
		createdAt: new Date(referenceTime - minutes * 60000).toISOString(),
		attendedAt:
			status === "attended"
				? new Date(referenceTime - (minutes - 5) * 60000).toISOString()
				: null,
		events: [],
	};
}
const store = new ContactStore([
	contact("P1", "pending", 24),
	contact("P2", "pending", 5),
	...Array.from({ length: 4 }, (_, i) =>
		contact(`H${i + 1}`, "attended", 35 + i * 10),
	),
]);
const deliveries = [];
const app = createContactServer({
	store,
	publicMode: true,
	allowedOrigins: [origin],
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
const report = {
	scope:
		"Controlled subscription and provider; real UI/API/Service Worker. No physical-device delivery assertion.",
	checks: [],
	axe: [],
	errors: [],
};
let browser;
async function check(name, fn) {
	if (
		process.env.CHAMA_PUSH_CHECK &&
		!new RegExp(process.env.CHAMA_PUSH_CHECK).test(name)
	)
		return;
	await fn();
	report.checks.push(name);
	console.log(`PASS ${name}`);
}
async function axe(page, label) {
	const result = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	report.axe.push({
		label,
		violations: result.violations.map((v) => ({
			id: v.id,
			targets: v.nodes.map((n) => n.target),
		})),
	});
	assert.equal(result.violations.length, 0, JSON.stringify(report.axe.at(-1)));
}
async function context(
	options = {},
	initial = "default",
	outcome = "granted",
	standalone = false,
) {
	const ctx = await browser.newContext({
		locale: "pt-BR",
		viewport: { width: 390, height: 844 },
		reducedMotion: "reduce",
		permissions: ["notifications", "clipboard-read", "clipboard-write"],
		...options,
	});
	await ctx.addInitScript(
		({ initial, outcome, standalone, endpoint }) => {
			let permission = initial;
			try {
				permission = localStorage.getItem("__qaPermission") || initial;
			} catch {
				/* Initial blank document has no storage origin. */
			}
			window.__permissionCalls = 0;
			window.__subscriptionCalls = 0;
			Object.defineProperty(Notification, "permission", {
				get: () => permission,
			});
			Notification.requestPermission = async () => {
				window.__permissionCalls++;
				window.__permissionGesture = navigator.userActivation.isActive;
				permission = outcome;
				localStorage.setItem("__qaPermission", permission);
				return permission;
			};
			if (standalone) {
				const match = window.matchMedia.bind(window);
				window.matchMedia = (query) => {
					const media = match(query);
					if (query === "(display-mode: standalone)")
						Object.defineProperty(media, "matches", { get: () => true });
					return media;
				};
			}
			let subscription = null;
			PushManager.prototype.getSubscription = async () => subscription;
			PushManager.prototype.subscribe = async (options) => {
				window.__subscriptionCalls++;
				subscription = {
					options,
					toJSON: () => ({
						endpoint,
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
		{
			initial,
			outcome,
			standalone,
			endpoint: `https://fcm.googleapis.com/fcm/send/${randomUUID()}`,
		},
	);
	ctx.on("page", (page) =>
		page.on("pageerror", (error) => report.errors.push(error.message)),
	);
	return ctx;
}
try {
	for (let i = 0; i < 50; i++) {
		if (
			await fetch(`${origin}/api/health`)
				.then((r) => r.ok)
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
	const pcContext = await context({ viewport: { width: 1440, height: 1000 } });
	const pc = await pcContext.newPage();
	await check(
		"entry offers permission without a menu action or a premature native request",
		async () => {
			await pc.goto(`${origin}/entregador/`);
			await expect(
				pc.getByRole("dialog", { name: "Receba os avisos" }),
			).toBeVisible();
			assert.equal(await pc.evaluate(() => window.__permissionCalls), 0);
			assert.equal(await pc.evaluate(() => window.__subscriptionCalls), 0);
			await axe(pc, "permission entry desktop");
			await pc.getByRole("button", { name: "Agora não", exact: true }).click();
			await expect(pc.getByRole("dialog")).toHaveCount(0);
		},
	);
	await check(
		"gray circular QR opens a minimal drawer with inline copy and no extra actions",
		async () => {
			// Independent filter runs still dismiss the entry offer.
			if (!pc.url().startsWith(origin)) {
				await pc.goto(`${origin}/entregador/`);
				await pc
					.getByRole("button", { name: "Agora não", exact: true })
					.click();
			}
			for (const width of [320, 390, 768]) {
				await pc.setViewportSize({ width, height: 844 });
				const qr = pc.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				});
				await expect(qr).toBeVisible();
				const shape = await qr.evaluate((el) => {
					const r = el.getBoundingClientRect(),
						style = getComputedStyle(el);
					return {
						width: r.width,
						height: r.height,
						radius: style.borderRadius,
						color: style.color,
						text: el.textContent.trim(),
					};
				});
				assert.equal(shape.width, shape.height);
				assert.equal(shape.radius, "50%");
				assert.equal(shape.text, "");
				assert.equal(shape.color, "rgb(187, 194, 190)");
				assert.ok(
					await pc.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
				);
				await pc.screenshot({
					path: `${output}/header-${width}.png`,
					clip: { x: 0, y: 0, width, height: 110 },
				});
			}
			await pc
				.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				})
				.click();
			const drawer = pc.getByRole("dialog", { name: "No seu celular" });
			await expect(drawer).toBeVisible();
			const input = drawer.getByRole("textbox", { name: "Link do Entregador" });
			const link = await input.inputValue();
			assert.ok(link.startsWith(`${origin}/entregador/`));
			assert.match(link, /#convite=[a-f0-9]{48}$/);
			assert.equal(
				await pc
					.getByRole("button", {
						name: /Gerar novo|Avisos no celular/,
					})
					.count(),
				0,
			);
			assert.equal(await pc.locator(".modal-content").count(), 0);
			const inline = await input.evaluate((el) =>
				el.parentElement.querySelector("button")?.getAttribute("aria-label"),
			);
			assert.equal(inline, "Copiar link");
			await pc.bringToFront();
			await drawer
				.getByRole("button", { name: "Copiar link", exact: true })
				.click();
			await expect(
				drawer.getByText("Link copiado.", { exact: true }),
			).toBeVisible();
			assert.equal(
				await pc.evaluate(() => navigator.clipboard.readText()),
				link,
			);
			await axe(pc, "QR drawer");
			await pc.screenshot({ path: `${output}/qr-drawer.png` });
			await pc.keyboard.press("Escape");
			await expect(drawer).toHaveCount(0);
			await expect(
				pc.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				}),
			).toBeFocused();
			await pc
				.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				})
				.click();
			await expect(input).not.toHaveValue(link);
			await pc
				.getByRole("button", { name: "Fechar QR Code", exact: true })
				.click();
		},
	);
	const phoneContext = await context();
	const phone = await phoneContext.newPage();
	let createdContact;
	await check(
		"a direct browser entry activates after one user tap without requiring a QR invitation",
		async () => {
			await phone.goto(`${origin}/entregador/`);
			await expect(
				phone.getByRole("dialog", { name: "Receba os avisos" }),
			).toBeVisible();
			await phone
				.getByRole("button", { name: "Permitir notificações", exact: true })
				.click();
			await expect(phone.getByRole("dialog")).toHaveCount(0);
			assert.equal(await phone.evaluate(() => window.__permissionCalls), 1);
			assert.equal(
				await phone.evaluate(() => window.__permissionGesture),
				true,
			);
			assert.equal(await phone.evaluate(() => window.__subscriptionCalls), 1);
			const token = await phone.evaluate(
				() => JSON.parse(localStorage.getItem("chama-push-device-v1")).token,
			);
			assert.equal(app.notifications.status(token).subscribed, true);
			await phone.getByRole("button", { name: /Notificações,/ }).click();
			assert.equal(
				await phone.getByRole("button", { name: /Avisos no celular/ }).count(),
				0,
			);
			await phone
				.getByRole("button", { name: "Fechar notificações", exact: true })
				.click();
		},
	);
	await check(
		"previous conversations share pending focus and all four are navigable in the deck",
		async () => {
			if (!phone.url().startsWith(origin)) {
				await phone.goto(`${origin}/entregador/`);
				await phone
					.getByRole("button", { name: "Permitir notificações", exact: true })
					.click();
				await expect(phone.getByRole("dialog")).toHaveCount(0);
			}
			await phone.evaluate(() => document.fonts.ready);
			const pending = phone.locator(
				'.pending-section .conversation-item[aria-current="true"]',
			);
			const focusColor = await pending.evaluate(
				(el) => getComputedStyle(el).backgroundColor,
			);
			const history = phone.locator(".history-section .conversation-item");
			await history.filter({ hasText: "Pedido H2" }).click();
			const chosen = history.filter({ hasText: "Pedido H2" });
			await expect(chosen).toHaveAttribute("aria-current", "true");
			await expect(chosen.getByText("Em foco", { exact: true })).toBeVisible();
			await expect
				.poll(() =>
					chosen.evaluate((el) => getComputedStyle(el).backgroundColor),
				)
				.toBe(focusColor);
			const deck = phone.getByRole("region", {
				name: "Carrossel de conversas anteriores",
				exact: true,
			});
			await expect(deck.locator(".cd-card[data-top='1']")).toContainText("H2");
			await expect(deck.locator(".cd-count")).toContainText("04");
			await phone.locator(".hero-stage").scrollIntoViewIfNeeded();
			await phone.screenshot({ path: `${output}/history-carousel.png` });
			await deck.focus();
			await phone.keyboard.press("ArrowRight");
			await expect(deck.locator(".cd-card[data-top='1']")).toContainText("H3");
			await deck.focus();
			await phone.keyboard.press("ArrowRight");
			await expect(deck.locator(".cd-card[data-top='1']")).toContainText("H4");
			await expect(
				phone.getByRole("button", { name: "Ver mais conversas", exact: true }),
			).toHaveCount(0);
			await expect(history.filter({ hasText: "Pedido H4" })).toHaveAttribute(
				"aria-current",
				"true",
			);
			assert.equal(
				store.list().filter((c) => c.status === "attended").length,
				4,
			);
			assert.equal(store.revision, 0);
			await phone.screenshot({ path: `${output}/history-focus.png` });
			await axe(phone, "history focus");
		},
	);
	await check(
		"Loja request reaches toast, inbox and enrolled device while previous cards stay available",
		async () => {
			await pc.goto(`${origin}/loja/`);
			assert.equal(
				await pc.getByRole("button", { name: "Conectar entregador" }).count(),
				0,
			);
			await pc
				.getByRole("textbox", { name: "Referência do pedido" })
				.fill("P-NEW");
			await pc
				.getByRole("textbox", { name: "O que precisa combinar?" })
				.fill("Combinar o ponto de retorno.");
			await pc
				.getByRole("button", { name: "Pedir retorno", exact: true })
				.click();
			await expect.poll(() => deliveries.length).toBe(1);
			createdContact = store.list().find((c) => c.reference === "P-NEW");
			assert.match(deliveries[0].body, /P-NEW/);
			assert.ok(!JSON.stringify(deliveries[0]).includes("ponto de retorno"));
			await expect(phone.locator(".notification-toast-layer")).toHaveAttribute(
				"data-phase",
				"visible",
			);
			await expect(phone.locator(".notification-toast")).toHaveCount(0, {
				timeout: 5000,
			});
			await phone.getByRole("button", { name: /Notificações,/ }).click();
			await expect(phone.locator(".notice-list")).toContainText("P-NEW");
			assert.equal(
				await phone.getByRole("button", { name: /Avisos no celular/ }).count(),
				0,
			);
			await axe(phone, "notifications without settings action");
			await phone
				.getByRole("button", { name: "Fechar notificações", exact: true })
				.click();
		},
	);
	await check(
		"push URL selects without confirming; one reminder stops after explicit confirmation",
		async () => {
			const url = new URL(`${origin}/entregador/`);
			url.searchParams.set("contact", createdContact.id);
			url.searchParams.set("operation", store.sessionId);
			url.searchParams.set("participant", "esquina");
			await phone.goto(url.href);
			await expect(phone.locator(".hero-stage")).toContainText("P-NEW");
			assert.equal(
				store.list().find((c) => c.id === createdContact.id).status,
				"pending",
			);
			store.settings.setAttentionMinutes(1);
			clock = Date.now() + 61000;
			await app.notifications.sweep();
			await app.notifications.sweep();
			const reminders = deliveries.filter((p) => p.body.includes("P-NEW"));
			assert.equal(reminders.length, 2);
			assert.match(reminders[1].title, /aguarda/);
			await phone.getByRole("slider").focus();
			await phone.keyboard.press("Enter");
			await expect
				.poll(() => store.list().find((c) => c.id === createdContact.id).status)
				.toBe("attended");
			clock += 61000;
			await app.notifications.sweep();
			assert.equal(
				deliveries.filter((p) => p.body.includes("P-NEW")).length,
				2,
			);
		},
	);
	await check(
		"confirmed and expired push links consult current state without auto-confirmation",
		async () => {
			const oldSession = store.sessionId;
			await phone.reload();
			await expect(
				phone.locator(".cd-card[data-top='1'] .contact-timeline"),
			).toBeVisible();
			const response = await pc.request.post(`${origin}/api/demo/reset`, {
				data: { sessionId: oldSession, mode: "empty" },
			});
			assert.equal(response.status(), 200);
			await phone.goto(
				`${origin}/entregador/?contact=${createdContact.id}&operation=${oldSession}`,
			);
			await expect(
				phone.getByText(
					/Este aviso pertence a uma demonstração que já terminou/,
				),
			).toBeVisible();
		},
	);
	await check(
		"denied permission is requested once and never creates a device credential",
		async () => {
			const deniedContext = await context({}, "default", "denied");
			const page = await deniedContext.newPage();
			await page.goto(`${origin}/entregador/`);
			await page
				.getByRole("button", { name: "Permitir notificações", exact: true })
				.click();
			await expect(
				page.getByText(/As notificações estão bloqueadas/),
			).toBeVisible();
			await page
				.getByRole("button", { name: "Continuar no Chama", exact: true })
				.click();
			assert.equal(await page.evaluate(() => window.__permissionCalls), 1);
			assert.equal(
				await page.evaluate(() => localStorage.getItem("chama-push-device-v1")),
				null,
			);
			await expect(page.getByRole("dialog")).toHaveCount(0);
			await deniedContext.close();
		},
	);
	await check(
		"iPhone browser explains installation without download dialogs or a premature permission call",
		async () => {
			const ios = await context({
				userAgent:
					"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
			});
			const page = await ios.newPage();
			await page.goto(`${origin}/entregador/`);
			await expect(page.getByText(/Para receber no iPhone/)).toBeVisible();
			assert.equal(
				await page
					.getByRole("button", { name: /Permitir notificações/ })
					.count(),
				0,
			);
			assert.equal(await page.evaluate(() => window.__permissionCalls), 0);
			await axe(page, "iPhone entry instructions");
			await ios.close();
		},
	);
	await check(
		"installed PWA with permission already granted connects quietly without another prompt",
		async () => {
			const pwa = await context(
				{
					userAgent:
						"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
				},
				"granted",
				"granted",
				true,
			);
			const page = await pwa.newPage();
			await page.goto(`${origin}/entregador/`);
			await expect
				.poll(() => page.evaluate(() => window.__subscriptionCalls))
				.toBe(1);
			await expect
				.poll(() =>
					page.evaluate(() => !!localStorage.getItem("chama-push-device-v1")),
				)
				.toBe(true);
			assert.equal(await page.evaluate(() => window.__permissionCalls), 0);
			await expect(page.getByRole("dialog")).toHaveCount(0);
			await pwa.close();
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
