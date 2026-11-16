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
const base = process.env.CHAMA_INSTALL_BASE ?? "/entregador/";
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
		"captures installation before drawer opens, prompts from the click and waits for actual appinstalled",
		async () => {
			const c = await context();
			const p = await c.newPage();
			await p.goto(origin + base);
			await p
				.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				})
				.waitFor();
			await offer(p);
			const drawer = await openQr(p);
			await expect(drawer.locator(".pwa-install")).toHaveAttribute(
				"data-install-ready",
				"true",
			);
			await drawer
				.getByRole("button", { name: "Instalar app", exact: true })
				.click();
			await expect(
				drawer.getByRole("button", {
					name: "Abrindo instalação…",
					exact: true,
				}),
			).toBeDisabled();
			assert.equal(await p.evaluate(() => window.__installCalls), 1);
			assert.equal(await p.evaluate(() => window.__installGesture), true);
			await choose(p, "accepted");
			await expect(
				drawer.getByText("Instalação solicitada. Conclua no navegador.", {
					exact: true,
				}),
			).toBeVisible();
			await expect(
				drawer.getByRole("button", { name: "Instalar app", exact: true }),
			).toBeVisible();
			await p.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
			await expect(
				drawer.getByRole("button", { name: "Instalar app", exact: true }),
			).toHaveCount(0);
			await expect(p.getByRole("dialog")).toHaveCount(1);
			await c.close();
		},
	);
	await check(
		"dismissal consumes the prompt; manual help stays inline and a fresh event can be used",
		async () => {
			const c = await context();
			const p = await c.newPage();
			await p.goto(origin + base);
			await p
				.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				})
				.waitFor();
			await offer(p);
			const drawer = await openQr(p);
			const install = drawer.getByRole("button", {
				name: "Instalar app",
				exact: true,
			});
			await install.click();
			await choose(p, "dismissed");
			await expect(
				drawer.getByText("Você pode instalar depois pelo menu do navegador.", {
					exact: true,
				}),
			).toBeVisible();
			await install.click();
			await expect(drawer.locator(".pwa-install-help")).toContainText(
				"menu do Chrome ou Edge",
			);
			assert.equal(await p.evaluate(() => window.__installCalls), 1);
			await expect(p.getByRole("dialog")).toHaveCount(1);
			await offer(p);
			await install.click();
			await choose(p, "dismissed");
			assert.equal(await p.evaluate(() => window.__installCalls), 2);
			await c.close();
		},
	);
	await check(
		"gray install action fits the drawer across widths without phantom scroll",
		async () => {
			const c = await context();
			const p = await c.newPage();
			await p.goto(origin + base);
			const drawer = await openQr(p);
			for (const width of [320, 390, 768]) {
				await p.setViewportSize({ width, height: 844 });
				await expect(
					drawer.getByRole("button", { name: "Instalar app", exact: true }),
				).toBeInViewport();
				const geometry = await drawer.evaluate((el) => {
					el.scrollTop = 100;
					const body = el.querySelector(".qr-drawer-body");
					return {
						outer: el.scrollTop,
						inner: body.scrollHeight - body.clientHeight,
						overflow: document.documentElement.scrollWidth > innerWidth,
					};
				});
				assert.equal(geometry.outer, 0);
				assert.ok(geometry.inner <= 1, JSON.stringify(geometry));
				assert.equal(geometry.overflow, false);
				if (width === 390)
					await p.screenshot({
						path: `${output}/qr-install-390.png`,
						mask: [drawer.locator(".qr-image"), drawer.getByRole("textbox")],
					});
			}
			await axe(p, "QR with install action");
			await c.close();
		},
	);
	await check(
		"iPhone installation uses inline home-screen steps in both entry and QR drawers",
		async () => {
			const c = await context({ ios: true });
			const p = await c.newPage();
			await p.goto(origin + base);
			const entry = p.getByRole("dialog", { name: "Receba os avisos" });
			await entry
				.getByRole("button", { name: "Instalar app", exact: true })
				.click();
			await expect(entry.locator(".pwa-install-help")).toContainText(
				"No Safari, toque em Compartilhar.",
			);
			await expect(entry.locator(".pwa-install-help")).toContainText(
				"Adicionar à Tela de Início",
			);
			await expect(p.getByRole("dialog")).toHaveCount(1);
			await axe(p, "iPhone installation steps");
			await p.screenshot({ path: `${output}/ios-install-390.png` });
			await entry
				.getByRole("button", { name: "Continuar no Chama", exact: true })
				.click();
			const qr = await openQr(p);
			await qr
				.getByRole("button", { name: "Instalar app", exact: true })
				.click();
			await expect(qr.locator(".pwa-install-help")).toContainText(
				"Adicionar à Tela de Início",
			);
			assert.equal(await p.evaluate(() => window.__installCalls), 0);
			await c.close();
		},
	);
	await check("install action is absent in the standalone PWA", async () => {
		const c = await context({ standalone: true, ios: true });
		const p = await c.newPage();
		await p.goto(origin + base);
		const drawer = await openQr(p);
		await expect(
			drawer.getByRole("button", { name: "Instalar app", exact: true }),
		).toHaveCount(0);
		await expect(p.getByRole("dialog")).toHaveCount(1);
		await c.close();
	});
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
