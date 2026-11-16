import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const courierOrigin = "https://chama-entregador.vercel.app";
const shopOrigin = "https://chama-loja.vercel.app";
const group = process.env.CHAMA_PWA_GROUP ?? "all";
const output = `docs/evidence/courier-push/public-pwa/${group}`;
await mkdir(output, { recursive: true });
const report = {
	startedAt: new Date().toISOString(),
	checks: [],
	files: [],
	axe: [],
	errors: [],
	httpErrors: [],
	physicalDeviceDeliveryVerified: false,
};
const expected = JSON.parse(
	await readFile("output/fronts/entregador/release.json", "utf8"),
);
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const reference = `QA-PWA-${Date.now().toString(36).toUpperCase()}`;
let browser, created, profile;
async function check(name, fn) {
	const packaging = /^(public production|root-scoped)/.test(name);
	if ((group === "flow" && packaging) || (group === "packaging" && !packaging))
		return;
	await fn();
	report.checks.push(name);
	console.log("PASS", name);
}
async function snapshot() {
	const r = await fetch(`${courierOrigin}/api/contacts`);
	assert.equal(r.status, 200);
	return r.json();
}
async function dismissEntry(page) {
	const dialog = page.getByRole("dialog", { name: "Receba os avisos" });
	await expect(dialog).toBeVisible();
	await page.getByRole("button", { name: "Agora não", exact: true }).click();
	await expect(dialog).toHaveCount(0);
}
async function axe(page, label) {
	const r = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	const violations = r.violations.map((v) => ({
		id: v.id,
		nodes: v.nodes.map((n) => n.target),
	}));
	report.axe.push({ label, violations });
	assert.equal(violations.length, 0, JSON.stringify(violations));
}
try {
	await check(
		"public production serves the reviewed artifact and push configuration without Vercel authentication",
		async () => {
			const release = await fetch(`${courierOrigin}/release.json`);
			assert.equal(release.status, 200);
			report.release = await release.json();
			assert.deepEqual(report.release, expected);
			const html = await readFile(
				"output/fronts/entregador/index.html",
				"utf8",
			);
			const resources = [
				"/index.html",
				"/sw.js",
				"/manifest.webmanifest",
				"/icons/chama-192.png",
				"/icons/chama-512.png",
				...Array.from(
					html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g),
					(m) => m[1],
				),
			];
			for (const path of resources) {
				const response = await fetch(courierOrigin + path);
				assert.equal(response.status, 200, path);
				const bytes = Buffer.from(await response.arrayBuffer());
				assert.equal(
					hash(bytes),
					hash(await readFile(`output/fronts/entregador${path}`)),
					path,
				);
				if (path === "/sw.js") {
					assert.match(response.headers.get("content-type"), /javascript/);
					assert.match(response.headers.get("cache-control"), /no-store/);
					assert.equal(response.headers.get("service-worker-allowed"), "/");
				}
				report.files.push({ path, sha256: hash(bytes) });
			}
			const [courier, shop] = await Promise.all(
				[courierOrigin, shopOrigin].map(async (origin) => {
					const r = await fetch(`${origin}/api/push/configuration`);
					assert.equal(r.status, 200);
					const data = await r.json();
					assert.deepEqual(Object.keys(data).sort(), [
						"enabled",
						"publicKey",
						"sessionId",
					]);
					assert.equal(data.enabled, true);
					assert.equal(data.publicKey.length, 87);
					return data;
				}),
			);
			assert.deepEqual(courier, shop);
			report.sharedOperation = courier.sessionId;
			report.beforeCount = (await snapshot()).contacts.length;
		},
	);
	const options = {
		executablePath:
			process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
		chromiumSandbox: true,
	};
	let context;
	if (group === "flow") {
		browser = await chromium.launch(options);
		context = await browser.newContext({
			viewport: { width: 390, height: 844 },
			locale: "pt-BR",
			reducedMotion: "reduce",
		});
	} else {
		profile = await mkdtemp("/tmp/playwright_chromiumdev_profile-");
		context = await chromium.launchPersistentContext(profile, {
			...options,
			viewport: { width: 390, height: 844 },
			locale: "pt-BR",
			reducedMotion: "reduce",
		});
		browser = context.browser();
	}
	function observe(ctx) {
		ctx.on("page", (p) => {
			p.on("pageerror", (e) => report.errors.push(e.message));
			p.on("response", (r) => {
				if (r.status() >= 400)
					report.httpErrors.push({
						path: new URL(r.url()).pathname,
						status: r.status(),
					});
			});
		});
	}
	observe(context);
	const courier = await context.newPage();
	await check(
		"root-scoped PWA manifest, icons, worker and entry permission are valid on the public origin",
		async () => {
			await courier.goto(`${courierOrigin}/`, {
				waitUntil: "domcontentloaded",
			});
			await expect(
				courier.getByRole("dialog", { name: "Receba os avisos" }),
			).toBeVisible();
			assert.equal(await courier.evaluate(() => isSecureContext), true);
			assert.equal(
				await courier.evaluate(() => Notification.permission),
				"default",
			);
			await axe(courier, "public entry permission");
			await courier.screenshot({ path: `${output}/permission-390.png` });
			await dismissEntry(courier);
			await expect
				.poll(() =>
					courier.evaluate(async () => {
						const r = await navigator.serviceWorker.getRegistration();
						return r?.active?.scriptURL;
					}),
				)
				.toBe(`${courierOrigin}/sw.js`);
			const worker = await courier.evaluate(async () => {
				const r = await navigator.serviceWorker.ready;
				return {
					scope: r.scope,
					script: r.active.scriptURL,
					controller: navigator.serviceWorker.controller?.scriptURL,
				};
			});
			assert.equal(worker.scope, `${courierOrigin}/`);
			assert.equal(worker.script, `${courierOrigin}/sw.js`);
			report.worker = worker;
			const cdp = await context.newCDPSession(courier);
			const manifest = await cdp.send("Page.getAppManifest");
			assert.deepEqual(manifest.errors, []);
			const data = JSON.parse(manifest.data);
			assert.equal(data.display, "standalone");
			assert.equal(
				new URL(data.start_url, manifest.url).href,
				`${courierOrigin}/`,
			);
			assert.equal(new URL(data.scope, manifest.url).href, `${courierOrigin}/`);
			report.installability = await cdp.send("Page.getInstallabilityErrors");
			assert.deepEqual(report.installability.installabilityErrors, []);
			await cdp.detach();
			report.manifest = {
				url: manifest.url,
				name: data.name,
				display: data.display,
				icons: data.icons.map((i) => i.sizes),
			};
			await courier
				.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				})
				.click();
			const drawer = courier.getByRole("dialog", { name: "No seu celular" });
			const input = drawer.getByRole("textbox", { name: "Link do Entregador" });
			const url = new URL(await input.inputValue());
			assert.equal(url.origin, courierOrigin);
			assert.equal(url.pathname, "/");
			await drawer
				.getByRole("button", { name: "Copiar link", exact: true })
				.click();
			await expect(
				drawer.getByText("Link copiado.", { exact: true }),
			).toBeVisible();
			const token = new URLSearchParams(url.hash.slice(1)).get("convite");
			const redeem = await courier.request.post(
				`${courierOrigin}/api/push/redeem`,
				{ data: { token } },
			);
			assert.equal(redeem.status(), 200);
			const device = await redeem.json();
			const status = await courier.request.get(
				`${courierOrigin}/api/push/device`,
				{ headers: { Authorization: `Bearer ${device.token}` } },
			);
			assert.equal(status.status(), 200);
			assert.equal((await status.json()).subscribed, false);
			report.invitationAndBearerProxyVerified = true;
			await axe(courier, "public QR drawer");
			await courier.screenshot({
				path: `${output}/qr-390.png`,
				mask: [input, drawer.locator(".qr-image")],
			});
			await drawer
				.getByRole("button", { name: "Fechar QR Code", exact: true })
				.click();
		},
	);
	if (group === "flow") {
		report.sharedOperation = (await snapshot()).sessionId;
		await courier.goto(`${courierOrigin}/`);
		await dismissEntry(courier);
	}
	const shopContext = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	observe(shopContext);
	const shop = await shopContext.newPage();
	await check(
		"Loja submission reaches the courier toast and inbox across public origins without confirming on view",
		async () => {
			await shop.goto(`${shopOrigin}/`, { waitUntil: "domcontentloaded" });
			await shop
				.getByRole("textbox", { name: "Referência do pedido" })
				.fill(reference);
			await shop
				.getByRole("textbox", { name: "O que precisa combinar?" })
				.fill("Teste público do PWA: combinar a entrada lateral.");
			const [result] = await Promise.all([
				shop.waitForResponse(
					(r) =>
						r.url().endsWith("/api/contacts") &&
						r.request().method() === "POST",
				),
				shop
					.getByRole("button", { name: "Pedir retorno", exact: true })
					.click(),
			]);
			assert.equal(result.status(), 201);
			created = (await result.json()).contact;
			assert.equal(created.reference, reference);
			await expect(
				courier.locator(".notification-toast-layer"),
			).toHaveAttribute("data-phase", "visible");
			await expect(courier.locator(".notification-toast")).toHaveCount(0, {
				timeout: 7000,
			});
			await expect(courier.locator(".notification-trigger")).toHaveAttribute(
				"data-pulsing",
				"true",
			);
			await courier.getByRole("button", { name: /Notificações,/ }).click();
			const row = courier.locator(
				`.notice-row[data-contact-id="${created.id}"]`,
			);
			await expect(row).toContainText(reference);
			await row.click();
			await expect(courier.getByRole("dialog")).toHaveCount(0);
			await expect(courier.locator('.cd-card[data-top="1"]')).toContainText(
				reference,
			);
			assert.equal(
				(await snapshot()).contacts.find((c) => c.id === created.id).status,
				"pending",
			);
			report.contact = {
				id: created.id,
				reference,
				statusAfterView: "pending",
			};
			await courier.screenshot({ path: `${output}/pending-390.png` });
		},
	);
	await check(
		"explicit confirmation returns to Loja and previous conversation timestamps use Brasilia time",
		async () => {
			await courier.getByRole("slider").focus();
			await courier.keyboard.press("Enter");
			await expect
				.poll(
					async () =>
						(await snapshot()).contacts.find((c) => c.id === created.id).status,
				)
				.toBe("attended");
			await shop
				.getByRole("link", { name: "Meus contatos", exact: true })
				.click();
			await shop
				.getByRole("textbox", { name: "Buscar pedido ou mensagem" })
				.fill(reference);
			await expect(
				shop.getByRole("row").filter({ hasText: reference }),
			).toContainText(/confirmada/i);
			await expect(
				courier
					.locator(".history-section .conversation-item")
					.filter({ hasText: reference }),
			).toBeVisible();
			await courier
				.locator(".history-section .conversation-item")
				.filter({ hasText: reference })
				.click();
			const top = courier.locator('.cd-card[data-top="1"]');
			await expect(top.locator(".contact-timeline")).toBeVisible();
			const confirmed = (await snapshot()).contacts.find(
				(c) => c.id === created.id,
			);
			assert.equal(
				confirmed.events.filter((e) => e.kind === "confirmed").length,
				1,
			);
			const requestedTime = new Intl.DateTimeFormat("pt-BR", {
				hour: "2-digit",
				minute: "2-digit",
				hourCycle: "h23",
				timeZone: "America/Sao_Paulo",
			}).format(new Date(confirmed.createdAt));
			await expect(top.locator(".contact-timeline")).toContainText(
				requestedTime,
			);
			report.contact = {
				...report.contact,
				statusAfterConfirmation: confirmed.status,
				createdAt: confirmed.createdAt,
				attendedAt: confirmed.attendedAt,
			};
			await courier.screenshot({ path: `${output}/confirmed-390.png` });
			await courier
				.locator('.history-section .conversation-item[aria-current="true"]')
				.click();
			await expect(courier.locator(".cd-root")).toHaveCount(0);
			await expect(courier.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"false",
			);
			await axe(courier, "public courier after confirmation");
		},
	);
	await check(
		"notification deep link opens the current conversation without adding another confirmation",
		async () => {
			const url = new URL(`${courierOrigin}/`);
			url.searchParams.set("contact", created.id);
			url.searchParams.set("operation", report.sharedOperation);
			url.searchParams.set("participant", "esquina");
			await courier.goto(url.href);
			await dismissEntry(courier);
			await expect(courier.locator('.cd-card[data-top="1"]')).toContainText(
				reference,
			);
			await expect(
				courier.locator('.cd-card[data-top="1"] .contact-timeline'),
			).toBeVisible();
			assert.equal(
				(await snapshot()).contacts
					.find((c) => c.id === created.id)
					.events.filter((e) => e.kind === "confirmed").length,
				1,
			);
			assert.ok(
				await courier.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
			);
		},
	);
	assert.deepEqual(report.errors, []);
	assert.deepEqual(report.httpErrors, []);
	report.finishedAt = new Date().toISOString();
} finally {
	if (created) {
		const state = await snapshot();
		const contact = state.contacts.find((c) => c.id === created.id);
		if (contact?.status === "pending") {
			const r = await fetch(
				`${courierOrigin}/api/contacts/${encodeURIComponent(created.id)}/confirm`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						sessionId: state.sessionId,
						courierId: contact.courierId,
					}),
				},
			);
			report.cleanup = { onlyOwnTestContactConfirmed: r.ok };
		}
	}
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	if (browser) await browser.close();
	if (profile) await rm(profile, { recursive: true, force: true });
}
