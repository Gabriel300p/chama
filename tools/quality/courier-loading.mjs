import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";
import { createContactServer } from "../../apps/api/src/server.ts";
import { ContactStore } from "../../packages/mock/src/store.ts";

const origin = process.env.CHAMA_LOADING_ORIGIN ?? "http://127.0.0.1:51941";
const base = process.env.CHAMA_LOADING_BASE ?? "/entregador/";
const output =
	process.env.CHAMA_LOADING_OUTPUT ??
	"docs/evidence/courier-push/loading/local";
await mkdir(output, { recursive: true });
let app, preview, browser;
const report = { origin, checks: [], axe: [], errors: [] };
async function check(name, run) {
	await run();
	report.checks.push(name);
	console.log("PASS", name);
}
async function context(reducedMotion = "reduce") {
	const c = await browser.newContext({
		viewport: { width: 390, height: 844 },
		locale: "pt-BR",
		reducedMotion,
	});
	await c.addInitScript(() =>
		Object.defineProperty(Notification, "permission", { get: () => "denied" }),
	);
	c.on("page", (p) => p.on("pageerror", (e) => report.errors.push(e.message)));
	return c;
}
try {
	if (!process.env.CHAMA_LOADING_ORIGIN) {
		app = createContactServer({
			store: new ContactStore(),
			publicMode: true,
			allowedOrigins: [origin],
		});
		await new Promise((r) => app.server.listen(0, "127.0.0.1", r));
		preview = spawn(process.execPath, ["tools/portfolio/preview.mjs"], {
			env: {
				...process.env,
				CHAMA_PORTFOLIO_API_PORT: String(app.server.address().port),
				CHAMA_PORTFOLIO_PREVIEW_PORT: "51941",
			},
			stdio: ["ignore", "pipe", "inherit"],
		});
		for (let i = 0; i < 50; i++) {
			if (
				await fetch(`${origin}/api/health`)
					.then((r) => r.ok)
					.catch(() => false)
			)
				break;
			await delay(100);
		}
	}
	browser = await chromium.launch({
		executablePath:
			process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
		chromiumSandbox: true,
	});
	const anchor = await browser.newContext();
	await anchor.newPage();
	await check(
		"slow first request shows the layout skeleton, accessible status and no old loading text",
		async () => {
			const c = await context("no-preference"),
				p = await c.newPage();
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
			await expect(p.getByRole("status")).toContainText(
				"Carregando suas conversas",
			);
			await expect(
				p.getByText("Buscando seus contatos…", { exact: true }),
			).toHaveCount(0);
			for (const width of [320, 390, 768]) {
				await p.setViewportSize({ width, height: 844 });
				assert.equal(
					await p.evaluate(
						() => document.documentElement.scrollWidth > innerWidth,
					),
					false,
				);
				assert.equal(
					await p
						.locator(".skeleton-block")
						.first()
						.evaluate((el) => getComputedStyle(el).animationName),
					"courier-skeleton-pulse",
				);
				if (width === 390)
					await p.screenshot({ path: `${output}/skeleton-390.png` });
				if (width === 768)
					await p.screenshot({ path: `${output}/skeleton-desktop.png` });
			}
			const axe = await new AxeBuilder({ page: p })
				.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
				.analyze();
			report.axe.push({
				label: "loading skeleton",
				violations: axe.violations.map((v) => v.id),
			});
			assert.equal(axe.violations.length, 0);
			release();
			await expect(p.locator(".courier-skeleton")).toHaveCount(0);
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await c.close();
		},
	);
	await check(
		"failed initial request keeps retry and returns to a skeleton while retrying",
		async () => {
			const c = await context(),
				p = await c.newPage();
			let mode = "fail",
				release;
			const gate = new Promise((r) => {
				release = r;
			});
			await p.route("**/api/contacts", async (route) => {
				if (mode === "fail")
					return route.fulfill({
						status: 503,
						contentType: "application/json",
						body: JSON.stringify({ message: "Controlled QA failure" }),
					});
				await gate;
				return route.continue();
			});
			await p.goto(origin + base, { waitUntil: "domcontentloaded" });
			await expect(
				p.getByRole("heading", {
					name: "A conexão deu uma pausa.",
					exact: true,
				}),
			).toBeVisible({ timeout: 15000 });
			await expect(p.locator(".courier-skeleton")).toHaveCount(0);
			mode = "retry";
			await p
				.getByRole("button", { name: "Tentar novamente", exact: true })
				.click();
			await expect(p.locator(".courier-skeleton")).toBeVisible();
			release();
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await c.close();
		},
	);
	await check("reduced motion disables skeleton pulsation", async () => {
		const c = await context(),
			p = await c.newPage();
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
		assert.equal(
			await p
				.locator(".skeleton-block")
				.first()
				.evaluate((el) => getComputedStyle(el).animationName),
			"none",
		);
		release();
		await expect(p.locator(".courier-workspace")).toBeVisible();
		await c.close();
	});
	await check(
		"mobile shows download, desktop keeps QR, and both contact lists align with their titles",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.goto(origin + base, { waitUntil: "domcontentloaded" });

			for (const width of [320, 390, 768]) {
				await p.setViewportSize({ width, height: 844 });
				const trigger = p
					.locator(".app-header")
					.getByRole("button", {
						name:
							width <= 640 ? "Instalar app" : "Instalar app ou abrir QR Code",
						exact: true,
					});
				await expect(trigger).toBeVisible();
				await expect(
					trigger.locator(
						width <= 640 ? ".courier-download-icon" : ".courier-qr-icon",
					),
				).toBeVisible();
				const alignment = await p
					.locator(".conversation-section")
					.evaluateAll((sections) =>
						sections.map((section) => ({
							title: section.querySelector("h2").getBoundingClientRect().left,
							rows: Array.from(
								section.querySelectorAll(".conversation-item .store-logo"),
								(el) => el.getBoundingClientRect().left,
							),
						})),
					);
				assert.ok(alignment.some((s) => s.rows.length > 0));
				for (const section of alignment)
					for (const left of section.rows)
						assert.ok(
							Math.abs(left - section.title) < 1,
							JSON.stringify(section),
						);
				if (width === 390) {
					await p.evaluate(() => document.fonts.ready);
					await p.screenshot({
						path: `${output}/loaded-390.png`,
					});
					await p.locator(".queue-heading").first().scrollIntoViewIfNeeded();
					await p.screenshot({ path: `${output}/list-390.png` });
					await p.evaluate(() => scrollTo(0, 0));
				}
			}
			await p
				.getByRole("button", {
					name: "Instalar app ou abrir QR Code",
					exact: true,
				})
				.click();
			await expect(
				p.getByRole("dialog", { name: "No seu celular" }),
			).toBeVisible();
			await c.close();
		},
	);
	assert.deepEqual(report.errors, []);
} finally {
	await writeFile(
		`${output}/report.json`,
		`${JSON.stringify(report, null, 2)}\n`,
	);
	await browser?.close();
	preview?.kill("SIGTERM");
	if (app) await app.close();
}
