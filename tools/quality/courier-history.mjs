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

const previewPort = Number(process.env.CHAMA_HISTORY_PORT ?? 51938);
const origin = `http://127.0.0.1:${previewPort}`;
const output =
	process.env.CHAMA_HISTORY_QA_OUTPUT ??
	"docs/evidence/courier-push/history-motion";
await mkdir(output, { recursive: true });
const now = Date.now();
const contacts = Array.from({ length: 1000 }, (_, i) => ({
	id: `H${String(i + 1).padStart(4, "0")}`,
	reference: `H${String(i + 1).padStart(4, "0")}`,
	storeId: ["esquina", "central", "jardim"][i % 3],
	courierId: "rafael",
	store: ["Z Deli", "Holy Burger", "Osnir Hamburger"][i % 3],
	courier: "Gabriel",
	contactName: "Marina",
	phone: "11900000001",
	message: "Combinar a entrada lateral.",
	status: "attended",
	createdAt: new Date(now - (i + 10) * 60000).toISOString(),
	attendedAt: new Date(now - (i + 5) * 60000).toISOString(),
	events: [],
}));
const store = new ContactStore(contacts);
const app = createContactServer({
	store,
	publicMode: true,
	maxContacts: 2000,
	allowedOrigins: [origin],
	push: { publicKey: generateVAPIDKeys().publicKey, send: async () => {} },
});
await new Promise((r) => app.server.listen(0, "127.0.0.1", r));
const preview = spawn(process.execPath, ["tools/portfolio/preview.mjs"], {
	env: {
		...process.env,
		CHAMA_PORTFOLIO_API_PORT: String(app.server.address().port),
		CHAMA_PORTFOLIO_PREVIEW_PORT: String(previewPort),
	},
	stdio: ["ignore", "pipe", "inherit"],
});
const report = { checks: [], axe: [], errors: [], metrics: {} };
let browser;
async function check(name, fn) {
	if (
		process.env.CHAMA_HISTORY_CHECK &&
		!new RegExp(process.env.CHAMA_HISTORY_CHECK).test(name)
	)
		return;
	await fn();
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
async function pageContext({
	permission = "denied",
	reducedMotion = "reduce",
	viewport = { width: 390, height: 844 },
} = {}) {
	const context = await browser.newContext({
		locale: "pt-BR",
		viewport,
		reducedMotion,
	});
	await context.addInitScript(
		(p) => Object.defineProperty(Notification, "permission", { get: () => p }),
		permission,
	);
	context.on("page", (p) =>
		p.on("pageerror", (e) => report.errors.push(e.message)),
	);
	return context;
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
	await check(
		"empty preserves readable copy while the image loads and omits the pending section",
		async () => {
			const context = await pageContext({ reducedMotion: "no-preference" });
			const page = await context.newPage();
			let release;
			const gate = new Promise((r) => {
				release = r;
			});
			await page.route("**/assets/empty-3d-*.webp", async (route) => {
				await gate;
				await route.continue();
			});
			await page.goto(`${origin}/entregador/`, {
				waitUntil: "domcontentloaded",
			});
			await expect(page.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"true",
			);
			assert.equal(
				await page.locator(".empty-card img").evaluate((el) => el.complete),
				false,
			);
			await expect
				.poll(() =>
					page
						.locator("#empty-heading")
						.evaluate((el) => getComputedStyle(el.parentElement).opacity),
				)
				.toBe("1");
			await expect(page.locator(".pending-section")).toHaveCount(0);
			release();
			await expect(page.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"false",
			);
			await expect
				.poll(() =>
					page
						.locator("#empty-heading")
						.evaluate((el) => getComputedStyle(el.parentElement).opacity),
				)
				.toBe("1");
			const geometry = await page.locator(".empty-card").evaluate((el) => ({
				paddingTop: parseFloat(getComputedStyle(el).paddingTop),
				paddingBottom: parseFloat(getComputedStyle(el).paddingBottom),
				imageReady:
					el.querySelector("img").complete &&
					el.querySelector("img").naturalWidth > 0,
			}));
			assert.ok(
				geometry.paddingTop >= 44 &&
					geometry.paddingBottom >= 52 &&
					geometry.imageReady,
			);
			report.metrics.empty = geometry;
			await axe(page, "empty with large history");
			await page.screenshot({ path: `${output}/empty-390.png` });
			await context.close();
		},
	);
	await check(
		"drawer fits content without phantom scroll and still scrolls on short screens",
		async () => {
			const context = await pageContext();
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/`);
			for (const viewport of [
				{ width: 390, height: 844 },
				{ width: 1440, height: 1000 },
				{ width: 320, height: 568 },
			]) {
				await page.setViewportSize(viewport);
				await page
					.getByRole("button", {
						name: "Instalar app ou abrir QR Code",
						exact: true,
					})
					.click();
				const drawer = page.getByRole("dialog", { name: "No seu celular" });
				await expect(
					drawer.getByRole("textbox", { name: "Link do Entregador" }),
				).toBeVisible();
				const geometry = await drawer.evaluate((el) => {
					el.scrollTop = 100;
					const body = el.querySelector(".qr-drawer-body");
					return {
						height: innerHeight,
						drawerScroll: el.scrollTop,
						bodyOverflow: body.scrollHeight - body.clientHeight,
					};
				});
				assert.equal(geometry.drawerScroll, 0);
				if (viewport.height >= 844)
					assert.ok(geometry.bodyOverflow <= 1, JSON.stringify(geometry));
				else {
					assert.ok(geometry.bodyOverflow > 0);
					await drawer.getByRole("textbox").scrollIntoViewIfNeeded();
					await expect(
						drawer.getByRole("button", { name: "Copiar link", exact: true }),
					).toBeInViewport();
				}
				report.metrics.drawers ??= [];
				report.metrics.drawers.push({ ...viewport, ...geometry });
				await drawer
					.getByRole("button", { name: "Fechar QR Code", exact: true })
					.click();
				await expect(drawer).toHaveCount(0);
			}
			await page.setViewportSize({ width: 390, height: 844 });
			await page.getByRole("button", { name: /Notificações,/ }).click();
			await expect(
				page.getByRole("dialog", { name: "Notificações", exact: true }),
			).toBeVisible();
			await axe(page, "notifications drawer");
			await page
				.getByRole("button", { name: "Fechar notificações", exact: true })
				.click();
			await context.close();
			const entry = await pageContext({ permission: "default" });
			const phone = await entry.newPage();
			await phone.goto(`${origin}/entregador/`);
			const permission = phone.getByRole("dialog", {
				name: "Receba os avisos",
			});
			await expect(permission).toBeVisible();
			assert.equal(
				await permission.evaluate((el) => {
					el.scrollTop = 100;
					return el.scrollTop;
				}),
				0,
			);
			await entry.close();
		},
	);
	await check(
		"carousel and list keep one focused row beyond a page; second click dismisses to empty",
		async () => {
			const context = await pageContext();
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/`);
			const row = (id) =>
				page
					.locator(".history-section .conversation-item")
					.filter({ hasText: `Pedido ${id}` });
			await row("H0001").click();
			const top = page.locator('.cd-card[data-top="1"]');
			await expect(top).toContainText("H0001");
			for (let i = 2; i <= 23; i++) {
				await page
					.getByRole("button", { name: "Próximo contato", exact: true })
					.click();
				const id = `H${String(i).padStart(4, "0")}`;
				await expect(top).toContainText(id);
				await expect(row(id)).toHaveAttribute("aria-current", "true");
				await expect(
					row(id).getByText("Em foco", { exact: true }),
				).toHaveAttribute("aria-hidden", "false");
				assert.equal(
					await page.locator('.history-section [aria-current="true"]').count(),
					1,
				);
			}
			assert.ok(
				Number(
					await page.locator(".history-sentinel").getAttribute("data-loaded"),
				) >= 23,
			);
			assert.ok((await page.locator(".cd-card").count()) <= 5);
			await row("H0023").scrollIntoViewIfNeeded();
			await page.screenshot({ path: `${output}/history-focus-390.png` });
			await row("H0023").click();
			await expect(page.locator(".cd-root")).toHaveCount(0);
			await expect(page.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"false",
			);
			assert.equal(
				await page.locator('.history-section [aria-current="true"]').count(),
				0,
			);
			await expect(page.locator(".pending-section")).toHaveCount(0);
			await row("H0001").scrollIntoViewIfNeeded();
			await row("H0001").focus();
			await page.keyboard.press("Enter");
			await expect(top).toContainText("H0001");
			await row("H0001").focus();
			await page.keyboard.press("Enter");
			await expect(page.locator(".cd-root")).toHaveCount(0);
			await expect(page.locator("#empty-heading")).toBeFocused();
			await context.close();
		},
	);

	await check(
		"gesture with normal motion preserves focus and dismisses smoothly",
		async () => {
			const context = await pageContext({ reducedMotion: "no-preference" });
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/`);
			await page
				.locator(".history-section .conversation-item")
				.filter({ hasText: "Pedido H0001" })
				.click();
			const top = page.locator('.cd-card[data-top="1"]');
			await expect(top).toContainText("H0001");
			await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
			const box = await top.boundingBox();
			await page.mouse.move(box.x + box.width * 0.75, box.y + 120);
			await page.mouse.down();
			await page.mouse.move(box.x + box.width * 0.25, box.y + 120, {
				steps: 8,
			});
			await page.mouse.up();
			await expect(top).toContainText("H0002");
			const active = page.locator(
				'.history-section .conversation-item[aria-current="true"]',
			);
			await expect(active).toContainText("H0002");
			await active.scrollIntoViewIfNeeded();
			await active.click();
			await expect(page.locator(".cd-root")).toHaveCount(0);
			await expect(page.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"false",
			);
			await expect
				.poll(() =>
					page
						.locator("#empty-heading")
						.evaluate((el) => getComputedStyle(el.parentElement).opacity),
				)
				.toBe("1");
			await expect(page.locator("#back-contact")).toBeHidden();
			await page.screenshot({ path: `${output}/deselected-390.png` });
			await context.close();
		},
	);
	await check(
		"infinite history advances automatically while the DOM stays bounded for 1000 conversations",
		async () => {
			const context = await pageContext();
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/`);
			await expect(page.locator(".history-sentinel")).toHaveAttribute(
				"data-total",
				"1000",
			);
			let loaded = Number(
				await page.locator(".history-sentinel").getAttribute("data-loaded"),
			);
			let maxRows = 0;
			const batches = [loaded];
			for (let i = 0; i < 6; i++) {
				await expect
					.poll(async () => {
						const sentinel = page.locator(".history-sentinel");
						const current = Number(await sentinel.getAttribute("data-loaded"));
						// Each measured block can change page height. Continue toward its new end.
						if (current <= loaded)
							await sentinel.evaluate((el) =>
								el.scrollIntoView({ block: "end", behavior: "instant" }),
							);
						return current;
					})
					.toBeGreaterThan(loaded);
				loaded = Number(
					await page.locator(".history-sentinel").getAttribute("data-loaded"),
				);
				batches.push(loaded);
				const mounted = await page
					.locator(".history-virtual-list > li")
					.count();
				maxRows = Math.max(maxRows, mounted);
				assert.ok(mounted <= 32, `mounted ${mounted}`);
			}
			assert.ok(loaded >= 140);
			assert.ok(loaded < 1000);
			await page.evaluate(() => window.scrollTo(0, 0));
			await expect(
				page
					.locator(".history-section .conversation-item")
					.filter({ hasText: "Pedido H0001" }),
			).toBeVisible();
			await page
				.getByRole("button", {
					name: "Recolher conversas anteriores",
					exact: true,
				})
				.click();
			const before = await page
				.locator(".history-sentinel")
				.getAttribute("data-loaded");
			await page.evaluate(() =>
				window.scrollTo(0, document.documentElement.scrollHeight),
			);
			await page.waitForTimeout(200);
			assert.equal(
				await page.locator(".history-sentinel").getAttribute("data-loaded"),
				before,
			);
			await page
				.getByRole("button", {
					name: "Expandir conversas anteriores",
					exact: true,
				})
				.click();
			report.metrics.history = {
				total: 1000,
				batches,
				maxMountedRows: maxRows,
			};
			await context.close();
		},
	);
	await check(
		"new pending contact enters and last confirmation returns to the spaced empty state",
		async () => {
			const context = await pageContext({ reducedMotion: "no-preference" });
			const page = await context.newPage();
			await page.goto(`${origin}/entregador/`);
			await expect(page.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"false",
			);
			const created = await page.request.post(`${origin}/api/contacts`, {
				data: {
					storeId: "esquina",
					sessionId: store.sessionId,
					operationId: "history-qa-final",
					data: {
						reference: "P-FINAL",
						contactName: "Marina",
						phone: "11900000001",
						message: "Combinar a entrada lateral.",
					},
				},
			});
			assert.equal(created.status(), 201);
			await expect(page.locator(".pending-section")).toBeVisible();
			await expect(page.locator('.cd-card[data-top="1"]')).toContainText(
				"P-FINAL",
			);
			await page.getByRole("slider").focus();
			await page.keyboard.press("Enter");
			await expect(page.locator(".pending-section")).toHaveCount(0);
			await expect(page.locator(".cd-root")).toHaveCount(0);
			await expect(page.locator(".empty-card")).toHaveAttribute(
				"aria-busy",
				"false",
			);
			await expect
				.poll(() =>
					page
						.locator("#empty-heading")
						.evaluate((el) => getComputedStyle(el.parentElement).opacity),
				)
				.toBe("1");
			await page.screenshot({ path: `${output}/after-confirmation-390.png` });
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
