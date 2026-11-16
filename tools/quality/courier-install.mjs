import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { generateVAPIDKeys } from "web-push";
import { createContactServer } from "../../apps/api/src/server.ts";
import { ContactStore } from "../../packages/mock/src/store.ts";

const origin = process.env.CHAMA_INSTALL_ORIGIN ?? "http://127.0.0.1:51939";
const base = process.env.CHAMA_INSTALL_BASE ?? "/";
const output =
	process.env.CHAMA_INSTALL_QA_OUTPUT ??
	"docs/evidence/courier-push/install-action/local";
await mkdir(output, { recursive: true });
let app, preview, browser;
if (!process.env.CHAMA_INSTALL_ORIGIN) {
	app = createContactServer({
		store: new ContactStore([]),
		publicMode: true,
		allowedOrigins: [origin],
		push: { publicKey: generateVAPIDKeys().publicKey, send: async () => {} },
	});
	await new Promise((r) => app.server.listen(0, "127.0.0.1", r));
	preview = spawn(process.execPath, ["tools/portfolio/preview.mjs"], {
		env: {
			...process.env,
			CHAMA_PORTFOLIO_ROOT: "output/fronts/entregador",
			CHAMA_PORTFOLIO_API_PORT: String(app.server.address().port),
			CHAMA_PORTFOLIO_PREVIEW_PORT: "51939",
		},
		stdio: ["ignore", "pipe", "inherit"],
	});
}
const report = {
	origin,
	scope:
		"Browser install events and standalone mode are controlled; no physical OS installation assertion.",
	checks: [],
	axe: [],
	errors: [],
};
async function check(name, fn) {
	try {
		await fn();
	} catch (error) {
		const pages = browser.contexts().flatMap((c) => c.pages());
		const page = pages.findLast((p) => p.url().startsWith(origin));
		await page?.screenshot({
			path: `${output}/failure.png`,
			mask: [page.locator(".qr-image"), page.getByRole("textbox")],
		});
		throw error;
	}
	report.checks.push(name);
	console.log("PASS", name);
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
async function context({ ios = false, standalone = false } = {}) {
	const c = await browser.newContext({
		viewport: { width: 390, height: 844 },
		locale: "pt-BR",
		reducedMotion: "reduce",
		...(ios
			? {
					userAgent:
						"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
				}
			: {}),
	});
	await c.addInitScript(
		({ standalone }) => {
			Object.defineProperty(Notification, "permission", {
				get: () => "denied",
			});
			window.__installCalls = 0;
			if (standalone) {
				const original = window.matchMedia.bind(window);
				window.matchMedia = (q) => {
					const m = original(q);
					if (q === "(display-mode: standalone)")
						Object.defineProperty(m, "matches", { get: () => true });
					return m;
				};
				Object.defineProperty(navigator, "standalone", { value: true });
			}
		},
		{ standalone },
	);
	c.on("page", (p) => p.on("pageerror", (e) => report.errors.push(e.message)));
	return c;
}
async function openQr(page) {
	if (process.env.CHAMA_INSTALL_ORIGIN) {
		await page.route("**/api/push/invitations", (route) =>
			route.fulfill({
				json: {
					token: "controlled-qa-invitation",
					expiresAt: Date.now() + 600000,
					courierId: "rafael",
					participant: "esquina",
				},
			}),
		);
	}
	await page
		.getByRole("button", { name: "Instalar app ou abrir QR Code", exact: true })
		.click();
	const drawer = page.getByRole("dialog", { name: "No seu celular" });
	await expect(
		drawer.getByRole("textbox", { name: "Link do Entregador" }),
	).toBeVisible();
	return drawer;
}
async function offer(page) {
	assert.equal(
		await page.evaluate(() => {
			const event = new Event("beforeinstallprompt", { cancelable: true });
			Object.assign(event, {
				prompt: () => {
					window.__installCalls++;
					window.__installGesture = navigator.userActivation.isActive;
					return Promise.resolve();
				},
				userChoice: new Promise((r) => {
					window.__installChoice = r;
				}),
			});
			window.dispatchEvent(event);
			return event.defaultPrevented;
		}),
		true,
	);
}
async function choose(page, outcome) {
	await page.evaluate(
		(outcome) => window.__installChoice({ outcome, platform: "web" }),
		outcome,
	);
}
try {
	if (app)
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
	const keepAlive = await browser.newContext();
	await keepAlive.newPage();
	await check(
		"mobile header opens the native install prompt directly without QR or invitation requests",
		async () => {
			const c = await context(),
				p = await c.newPage();
			let invitations = 0;
			p.on("request", (r) => {
				if (r.url().includes("/push/invitations")) invitations++;
			});
			await p.goto(origin + base);
			const install = p
				.locator(".app-header")
				.getByRole("button", { name: "Instalar app", exact: true });
			await expect(install).toBeVisible();
			await offer(p);
			await install.click();
			await expect(
				p.getByRole("button", { name: "Abrindo instalação…", exact: true }),
			).toBeDisabled();
			assert.equal(await p.evaluate(() => window.__installCalls), 1);
			assert.equal(await p.evaluate(() => window.__installGesture), true);
			await expect(
				p.getByRole("dialog", { name: "No seu celular" }),
			).toHaveCount(0);
			await choose(p, "accepted");
			await expect(
				p.getByText("Instalação solicitada. Conclua no navegador.", {
					exact: true,
				}),
			).toBeVisible();
			await expect(install).toBeVisible();
			await p.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
			await expect(install).toHaveCount(0);
			assert.equal(invitations, 0);
			await c.close();
		},
	);
	await check(
		"dismissal is not replayed; unavailable installation gives inline help and accepts a fresh event",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.goto(origin + base);
			const install = p
				.locator(".app-header")
				.getByRole("button", { name: "Instalar app", exact: true });
			await expect(install).toBeVisible();
			await offer(p);
			await install.click();
			await choose(p, "dismissed");
			await expect(
				p.getByText("Você pode instalar depois pelo menu do navegador.", {
					exact: true,
				}),
			).toBeVisible();
			await install.click();
			await expect(
				p.getByText(
					"No menu do Chrome ou Edge, escolha Instalar app ou Adicionar à tela inicial.",
					{ exact: true },
				),
			).toBeVisible();
			assert.equal(await p.evaluate(() => window.__installCalls), 1);
			await expect(p.getByRole("dialog")).toHaveCount(0);
			await axe(p, "inline install guidance");
			await p.screenshot({ path: `${output}/mobile-install-help.png` });
			await offer(p);
			await install.click();
			await choose(p, "dismissed");
			assert.equal(await p.evaluate(() => window.__installCalls), 2);
			await c.close();
		},
	);
	await check(
		"iPhone header offers home-screen instructions without a QR drawer, including a wide mobile viewport",
		async () => {
			const c = await context({ ios: true }),
				p = await c.newPage();
			await p.goto(origin + base);
			const entry = p.getByRole("dialog", { name: "Receba os avisos" });
			await expect(entry).toBeVisible();
			await entry
				.getByRole("button", { name: "Continuar no Chama", exact: true })
				.click();
			await p
				.locator(".app-header")
				.getByRole("button", { name: "Instalar app", exact: true })
				.click();
			await expect(
				p.getByText(
					"No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.",
					{ exact: true },
				),
			).toBeVisible();
			await expect(p.getByRole("dialog")).toHaveCount(0);
			assert.equal(await p.evaluate(() => window.__installCalls), 0);
			await axe(p, "iPhone header install instructions");
			await p.screenshot({ path: `${output}/ios-install-header.png` });
			await p.setViewportSize({ width: 900, height: 844 });
			await expect(
				p
					.locator(".app-header")
					.getByRole("button", { name: "Instalar app", exact: true }),
			).toBeVisible();
			await expect(
				p.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				}),
			).toHaveCount(0);
			await c.close();
		},
	);
	await check(
		"desktop retains the QR drawer and its install action",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.setViewportSize({ width: 1280, height: 900 });
			await p.goto(origin + base);
			const drawer = await openQr(p);
			await expect(
				drawer.getByRole("button", { name: "Instalar app", exact: true }),
			).toBeVisible();
			await axe(p, "desktop QR drawer");
			await p.screenshot({
				path: `${output}/desktop-qr.png`,
				mask: [drawer.locator(".qr-image"), drawer.getByRole("textbox")],
			});
			await c.close();
		},
	);
	await check(
		"skeleton header matches the loaded button positions and the standalone action count",
		async () => {
			for (const standalone of [false, true]) {
				const c = await context({ standalone });
				for (const width of standalone ? [390] : [320, 390, 768]) {
					const p = await c.newPage();
					await p.setViewportSize({ width, height: 844 });
					let release;
					const gate = new Promise((r) => {
						release = r;
					});
					await p.route("**/api/contacts", async (route) => {
						await gate;
						await route.continue();
					});
					await p.goto(origin + base, { waitUntil: "domcontentloaded" });
					await expect(p.locator(".courier-skeleton")).toBeVisible();
					const skeleton = await p
						.locator(
							".courier-skeleton .courier-header-actions > .skeleton-circle",
						)
						.evaluateAll((els) =>
							els.map((el) => {
								const r = el.getBoundingClientRect();
								return { x: r.x, y: r.y, width: r.width, height: r.height };
							}),
						);
					assert.equal(skeleton.length, standalone ? 1 : 2);
					assert.ok(skeleton.every((r) => r.width === 48 && r.height === 48));
					if (skeleton.length === 2) {
						assert.equal(skeleton[0].y, skeleton[1].y);
						assert.equal(skeleton[1].x - skeleton[0].x - skeleton[0].width, 12);
					}
					if (width === 390 && !standalone)
						await p.screenshot({ path: `${output}/skeleton-header-390.png` });
					release();
					await expect(p.locator(".courier-workspace")).toBeVisible();
					const buttons = await p
						.locator(".app-header .courier-header-actions > button")
						.evaluateAll((els) =>
							els.map((el) => {
								const r = el.getBoundingClientRect();
								return { x: r.x, y: r.y, width: r.width, height: r.height };
							}),
						);
					assert.deepEqual(buttons, skeleton);
					if (standalone)
						await expect(
							p.getByRole("button", { name: "Instalar app", exact: true }),
						).toHaveCount(0);
					if (width === 390 && !standalone)
						await p.screenshot({ path: `${output}/loaded-header-390.png` });
					await p.close();
				}
				await c.close();
			}
		},
	);

	assert.deepEqual(report.errors, []);
} finally {
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	if (browser) await browser.close();
	preview?.kill("SIGTERM");
	if (app) await app.close();
}
