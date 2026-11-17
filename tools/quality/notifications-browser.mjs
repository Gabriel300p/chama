import assert from "node:assert/strict";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const cdp = process.env.CHAMA_QA_CDP;
const apiOrigin = process.env.CHAMA_QA_API_ORIGIN;
const port = Number(process.env.CHAMA_QA_PREVIEW_PORT ?? 49720);
const output =
	process.env.CHAMA_QA_OUTPUT ?? "output/reconciliation/notifications";
if (
	!cdp ||
	!apiOrigin ||
	!["127.0.0.1", "localhost"].includes(new URL(apiOrigin).hostname)
)
	throw new Error(
		"Notifications QA requires an isolated loopback API and sandboxed browser.",
	);
const origin = `http://127.0.0.1:${port + 3}`;
const courierOrigin = `http://127.0.0.1:${port + 1}`;
const browser = await chromium.connectOverCDP(cdp, { noDefaults: true });
const results = [],
	errors = [];
await mkdir(output, { recursive: true });
const assets = "apps/docs/dist/assets";
const indexFile = (await readdir(assets)).find((name) =>
	/^central-search-index-.*\.json$/.test(name),
);
assert.ok(indexFile);
const documents = JSON.parse(await readFile(`${assets}/${indexFile}`, "utf8"));
const routes = [
	...new Set(
		documents
			.map((item) => item.path)
			.filter((path) => path.startsWith("/product/backlog/")),
	),
];
assert.equal(routes.length, 16);
const pushPath = "/product/backlog/notificacoes-push";
assert.ok(
	documents.some(
		(item) =>
			item.path === "/product/delivery" &&
			item.text.includes("vínculo do aparelho"),
	),
);
assert.ok(
	!documents
		.filter((item) => item.path === pushPath)
		.some((item) => /prova de conceito/.test(item.text)),
);
try {
	for (const width of [390, 1440]) {
		const context = await browser.newContext({
			viewport: { width, height: 1000 },
			locale: "pt-BR",
			reducedMotion: "reduce",
		});
		try {
			const page = await context.newPage();
			page.on("pageerror", (error) => errors.push(error.message));
			for (const path of [
				...routes,
				"/product/delivery",
				"/engineering/entregador",
				"/product/backlog",
			]) {
				await page.goto(origin + path);
				await expect(page.locator("main h1").first()).toBeVisible();
				await page.evaluate(() => document.fonts.ready);
				assert.equal(
					await page.evaluate(
						() => document.documentElement.scrollWidth > innerWidth,
					),
					false,
					path,
				);
				if (path === "/product/backlog") {
					await expect(page.locator("main #limites")).toContainText(
						"publicados nos três apps",
					);
					assert.ok(
						!(await page.locator("main #limites").innerText()).includes(
							"implementação pendente",
						),
					);
				} else if (path === pushPath) {
					await expect(page.locator("main")).toContainText(
						"Web Push publicado",
					);
					assert.ok(
						!(await page.locator("main").innerText()).includes(
							"prova de conceito",
						),
					);
					await page
						.getByText("Ficha e pontos em aberto", { exact: true })
						.click();
					await page
						.getByRole("link", {
							name: "Notificações e roteiro físico",
							exact: true,
						})
						.click();
					await expect(page.locator("#notificacoes")).toBeVisible();
				} else if (path.endsWith("correcao-de-atendimento")) {
					await expect(page.locator("main")).toContainText(
						"Fluxo publicado nos três apps",
					);
					assert.ok(
						!(await page.locator("main").innerText()).includes(
							"Implementação pendente",
						),
					);
				} else if (path === "/product/delivery") {
					const section = page.locator("#notificacoes");
					await expect(section).toContainText(
						"O que falta validar em aparelhos reais",
					);
					await expect(section.locator("table")).toHaveCount(2);
					await section.screenshot({
						path: `${output}/notifications-${width}.png`,
					});
					const violations = (
						await new AxeBuilder({ page })
							.include("#notificacoes")
							.withTags(["wcag2a", "wcag2aa"])
							.analyze()
					).violations.filter((item) =>
						["serious", "critical"].includes(item.impact),
					);
					assert.deepEqual(violations, []);
				} else if (path === "/engineering/entregador") {
					await expect(
						page.getByRole("link", {
							name: "guia na entrega atual",
							exact: true,
						}),
					).toHaveAttribute(
						"href",
						"https://chama-central.vercel.app/product/delivery#notificacoes",
					);
				}
				results.push({ path, width, rendered: true, overflow: false });
			}
			await page.goto(`${origin}/product/backlog/compreensao-do-fluxo`);
			await page.getByText("Ficha e pontos em aberto", { exact: true }).click();
			await page
				.getByRole("link", { name: "Versão atual", exact: true })
				.click();
			await expect(page.locator("#limites")).toBeVisible();
			await page
				.getByRole("button", { name: "Pesquisar na Central", exact: true })
				.click();
			await page
				.getByRole("combobox", { name: "Pesquisar na Central", exact: true })
				.fill("vínculo aparelho");
			await expect(
				page
					.getByRole("option")
					.filter({ hasText: "Notificações do Entregador" })
					.first(),
			).toBeVisible();
			results.push({ width, linksAndSearch: "passed" });
		} finally {
			await context.close();
		}
	}

	// Control only browser push capabilities and /push responses; contacts use the real isolated API.
	const context = await browser.newContext({
		viewport: { width: 390, height: 844 },
		reducedMotion: "reduce",
	});
	try {
		await context.addInitScript(() => {
			const subscription = {
				options: {},
				toJSON: () => ({
					endpoint: "https://fcm.googleapis.com/fcm/send/controlled-test",
					keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
				}),
			};
			const worker = {
				active: {},
				pushManager: { getSubscription: async () => subscription },
			};
			Object.defineProperty(navigator, "serviceWorker", {
				configurable: true,
				value: { register: async () => worker, ready: Promise.resolve(worker) },
			});
			const notification = {
				permission:
					sessionStorage.getItem("qa-initial-permission") ?? "granted",
				requestPermission: async () => {
					notification.permission = "denied";
					return "denied";
				},
			};
			Object.defineProperty(window, "Notification", {
				configurable: true,
				value: notification,
			});
			Object.defineProperty(window, "PushManager", {
				configurable: true,
				value: class {},
			});
		});
		const page = await context.newPage();
		page.on("pageerror", (error) => errors.push(error.message));
		let device,
			redemptions = 0,
			failNext = false,
			invitations = 0,
			subscriptions = 0;
		const devices = new Map();
		const sessionId = "11111111-1111-4111-8111-111111111111";
		await page.route("**/api/push/**", async (route) => {
			const path = new URL(route.request().url()).pathname;
			let body,
				status = 200;
			if (path.endsWith("/configuration"))
				body = { enabled: true, publicKey: "AQ", sessionId };
			else if (path.endsWith("/invitations")) {
				invitations++;
				if (failNext) {
					failNext = false;
					status = 503;
					body = {
						code: "unavailable",
						message: "Falha controlada de renovação",
					};
				} else
					body = {
						token: "a".repeat(48),
						expiresAt: Date.now() + 600000,
						courierId: "rafael",
						participant: "esquina",
					};
			} else if (path.endsWith("/redeem")) {
				redemptions++;
				device = {
					token: String(redemptions).repeat(48),
					expiresAt: Date.now() + 7200000,
					courierId: "rafael",
					participant: "esquina",
					sessionId,
				};
				devices.set(device.token, { ...device, subscribed: false });
				body = device;
			} else if (path.endsWith("/device") || path.endsWith("/subscribe")) {
				const token = route
					.request()
					.headers()
					.authorization?.replace(/^Bearer /, "");
				const current = devices.get(token);
				if (!current || current.expiresAt <= Date.now()) {
					status = 410;
					body = { code: "session_expired", message: "Vínculo expirou" };
				} else {
					if (path.endsWith("/subscribe")) current.subscribed = true;
					const { token: _token, ...data } = current;
					body = data;
				}
			} else throw new Error(`Unexpected push route: ${path}`);
			await route.fulfill({
				status,
				contentType: "application/json",
				body: JSON.stringify(body),
			});
			if (path.endsWith("/subscribe") && status === 200) subscriptions++;
		});
		await page.goto(courierOrigin);
		await expect.poll(() => redemptions).toBe(1);
		await expect.poll(() => subscriptions).toBe(1);
		await expect(page.getByRole("dialog")).toHaveCount(0);
		devices.get(device.token).expiresAt = Date.now() - 1;
		// Device status polls every 15s, using a real HTTP response to expose expiry.
		await expect.poll(() => redemptions, { timeout: 25000 }).toBe(2);
		await expect.poll(() => subscriptions).toBe(2);
		failNext = true;
		devices.get(device.token).expiresAt = Date.now() - 1;
		await expect(
			page
				.getByRole("alert")
				.filter({ hasText: "Falha controlada de renovação" }),
		).toBeVisible({ timeout: 25000 });
		assert.equal(invitations, 3);
		await page
			.getByRole("button", { name: "Permitir notificações", exact: true })
			.click();
		await expect.poll(() => redemptions).toBe(3);
		await expect.poll(() => subscriptions).toBe(3);
		await expect(page.getByRole("dialog")).toHaveCount(0);
		results.push({
			pushRecovery:
				"initial activation, expiry, failed renewal and explicit retry passed",
			redemptions,
			invitations,
		});
		const api = async (path, input) => {
			const response = await fetch(`${apiOrigin}/api${path}`, {
				method: input === undefined ? "GET" : "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Chama-Protocol": "2",
				},
				body: input === undefined ? undefined : JSON.stringify(input),
			});
			assert.ok(response.ok, `${path}: ${response.status}`);
			return response.json();
		};
		const current = await api("/contacts");
		const { contact } = await api("/contacts", {
			sessionId: current.sessionId,
			storeId: "esquina",
			operationId: crypto.randomUUID(),
			data: {
				reference: "AVISO-DISPENSA",
				phone: "11900000001",
				message: "Contato fictício de QA",
				contactName: "QA",
			},
		});
		await expect(
			page.getByText("AVISO-DISPENSA", { exact: false }).first(),
		).toBeVisible();
		await api(`/contacts/${contact.id}/returns`, {
			sessionId: current.sessionId,
			courierId: "rafael",
			expectedVersion: contact.version,
			operationId: crypto.randomUUID(),
			outcome: "no_longer_needed",
			comment: "Teste controlado de dispensa",
		});
		await page.getByRole("button", { name: /^Notificações, / }).click();
		const notice = page
			.locator(`button[data-contact-id="${contact.id}"]`)
			.first();
		await expect(notice).toContainText("Dispensado");
		assert.ok(!(await notice.innerText()).includes("Pediu retorno"));
		await notice.click();
		assert.equal(
			(await api("/contacts")).contacts.find((item) => item.id === contact.id)
				.status,
			"dismissed",
		);
		results.push({
			internalNotice: "dismissed label and opening preserve the terminal state",
		});
		await page.evaluate(() => {
			localStorage.clear();
			sessionStorage.setItem("qa-initial-permission", "default");
		});
		await page.reload();
		await page
			.getByRole("button", { name: "Permitir notificações", exact: true })
			.click();
		await expect(page.getByRole("alert")).toContainText("não foram permitidos");
		await page.evaluate(() => {
			window.Notification.permission = "granted";
			window.dispatchEvent(new Event("focus"));
		});
		await expect.poll(() => subscriptions).toBe(4);
		await expect(page.getByRole("dialog")).toHaveCount(0);
		results.push({
			permissionRecovery:
				"initial denial followed by grant in settings recovers on focus without reload",
		});
	} finally {
		await context.close();
	}
	assert.deepEqual(errors, []);
	console.log(
		`PASS ${results.length} notification and editorial browser checks`,
	);
} finally {
	await writeFile(
		`${output}/results.json`,
		JSON.stringify(
			{ results, errors, checkedAt: new Date().toISOString() },
			null,
			2,
		),
	);
	await browser.close();
}
