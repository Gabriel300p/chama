import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { chromium, expect } from "playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { createContactServer } from "../../apps/api/src/server.ts";
import { ContactStore } from "../../packages/mock/src/store.ts";

const origin = process.env.CHAMA_RESUME_ORIGIN ?? "http://127.0.0.1:51949";
const output = process.env.CHAMA_RESUME_OUTPUT ?? "output/courier-resume/local";
await mkdir(output, { recursive: true });
const report = { origin, checks: [], errors: [], axe: [] };
let browser, preview, api;
const store = new ContactStore();
async function check(name, run) {
	if (
		process.env.CHAMA_RESUME_FILTER &&
		!name.includes(process.env.CHAMA_RESUME_FILTER)
	)
		return;
	await run();
	report.checks.push(name);
	console.log("PASS", name);
}
async function page() {
	const context = await browser.newContext({
		viewport: { width: 390, height: 844 },
		reducedMotion: "reduce",
		locale: "pt-BR",
	});
	await context.addInitScript(() =>
		Object.defineProperty(Notification, "permission", { get: () => "denied" }),
	);
	const p = await context.newPage();
	p.on("pageerror", (e) => report.errors.push(e.message));
	return p;
}
async function hide(p) {
	await p.evaluate(() => {
		Object.defineProperty(document, "visibilityState", {
			configurable: true,
			value: "hidden",
		});
		document.dispatchEvent(new Event("visibilitychange"));
	});
}
async function show(p) {
	await p.evaluate(() => {
		Object.defineProperty(document, "visibilityState", {
			configurable: true,
			value: "visible",
		});
		document.dispatchEvent(new Event("visibilitychange"));
	});
}
const pendingSlider = (p) =>
	p.locator(".cd-card[data-top='1'] [role='slider']");
try {
	if (!process.env.CHAMA_RESUME_ORIGIN) {
		api = createContactServer({
			store,
			publicMode: true,
			allowedOrigins: [origin],
		});
		await new Promise((r) => api.server.listen(0, "127.0.0.1", r));
		preview = spawn(process.execPath, ["tools/portfolio/preview.mjs"], {
			env: {
				...process.env,
				CHAMA_PORTFOLIO_ROOT: "output/fronts/entregador",
				CHAMA_PORTFOLIO_API_PORT: String(api.server.address().port),
				CHAMA_PORTFOLIO_PREVIEW_PORT: "51949",
			},
			stdio: ["ignore", "pipe", "inherit"],
		});
		for (let i = 0; i < 50; i++) {
			if (
				await fetch(origin + "/api/health")
					.then((r) => r.ok)
					.catch(() => false)
			)
				break;
			await delay(100);
		}
	}
	browser = await chromium.launch({
		executablePath: "/tmp/chama-architecture-browser/chrome",
		chromiumSandbox: true,
	});
	const anchor = await browser.newContext();
	await anchor.newPage();
	await check(
		"attention notices appear in drawer; reading one keeps arrival independent and never confirms",
		async () => {
			const p = await page();
			let writes = 0;
			p.on("request", (r) => {
				if (r.method() === "POST" && r.url().includes("/confirm")) writes++;
			});
			await p.goto(origin);
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await p.getByRole("button", { name: /^Notificações,/ }).click();
			const warning = p
				.locator(".notice-row")
				.filter({ hasText: "Tempo no limite" })
				.first();
			await expect(warning).toBeVisible();
			const id = await warning.getAttribute("data-contact-id");
			await warning.click();
			await expect(
				p.getByRole("dialog", { name: "Notificações", exact: true }),
			).toHaveCount(0);
			await expect(pendingSlider(p)).toBeVisible();
			await p.getByRole("button", { name: /^Notificações,/ }).click();
			await expect(
				p.locator(".notice-row[data-contact-id='" + id + "']"),
			).toHaveCount(1);
			await expect(
				p.getByRole("button", { name: "Expandir notificações lidas" }),
			).toBeVisible();
			await p
				.getByRole("button", { name: "Expandir notificações lidas" })
				.click();
			await expect(
				p
					.locator("#read-notifications .notice-row")
					.filter({ hasText: "Tempo no limite" }),
			).toBeVisible();
			const audit = await new AxeBuilder({ page: p })
				.withTags(["wcag2a", "wcag2aa"])
				.analyze();
			report.axe.push(audit.violations.map((v) => v.id));
			assert.equal(
				audit.violations.length,
				0,
				JSON.stringify(
					audit.violations.map((v) => ({
						id: v.id,
						nodes: v.nodes.map((n) => ({
							html: n.html,
							summary: n.failureSummary,
						})),
					})),
				),
			);
			await p.screenshot({ path: output + "/drawer.png" });
			assert.equal(writes, 0);
			await p.context().close();
		},
	);
	await check(
		"every foreground return gates actions until contacts AND settings refresh, retaining selection and read notices",
		async () => {
			const p = await page();
			await p.goto(origin);
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await p.getByRole("button", { name: /^Notificações,/ }).click();
			const notice = p.locator(".notice-row").first();
			const noticeReference = (await notice.innerText()).match(
				/Pedido (\S+)/,
			)[1];
			await notice.click();
			await expect(
				p.getByRole("dialog", { name: "Notificações", exact: true }),
			).toHaveCount(0);
			await expect(p.locator("#contact-heading")).toContainText(
				noticeReference,
			);
			const historyRow = p
				.locator(".history-section .conversation-item")
				.last();
			const historyReference = (await historyRow.innerText()).match(
				/Pedido (\S+)/,
			)[1];
			await historyRow.click();
			await expect(historyRow).toHaveAttribute("aria-current", "true");
			await expect(p.locator("#contact-heading")).toContainText(
				historyReference,
			);
			const heading = await p.locator("#contact-heading").textContent();
			const badge = await p
				.getByRole("button", { name: /^Notificações,/ })
				.getAttribute("aria-label");
			let releaseContacts, releaseSettings;
			const contactsGate = new Promise((r) => {
				releaseContacts = r;
			});
			const settingsGate = new Promise((r) => {
				releaseSettings = r;
			});
			await p.route("**/api/contacts", async (route) => {
				await contactsGate;
				await route.continue();
			});
			await p.route("**/api/settings", async (route) => {
				await settingsGate;
				await route.continue();
			});
			await hide(p);
			await show(p);
			await expect(p.locator(".courier-skeleton")).toBeVisible();
			await expect(p.locator(".courier-workspace")).toBeHidden();
			await p.screenshot({ path: output + "/resume-skeleton.png" });
			releaseContacts();
			await delay(300);
			await expect(p.locator(".courier-skeleton")).toBeVisible();
			releaseSettings();
			await expect(p.locator(".courier-workspace")).toBeVisible({
				timeout: 15000,
			});
			await expect(p.locator("#contact-heading")).toHaveText(heading);
			await expect(
				p.getByRole("button", { name: /^Notificações,/ }),
			).toHaveAttribute("aria-label", badge);
			await p.context().close();
		},
	);
	await check(
		"failed resume blocks old actions and manual retry recovers without mutation replay",
		async () => {
			const p = await page();
			let writes = 0;
			p.on("request", (r) => {
				if (r.method() === "POST") writes++;
			});
			await p.goto(origin);
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await p.route("**/api/contacts", (route) =>
				route.fulfill({
					status: 503,
					json: { code: "unavailable", message: "Controlled failure" },
				}),
			);
			await hide(p);
			await show(p);
			await expect(p.locator(".courier-skeleton")).toBeVisible();
			await expect(
				p.getByRole("heading", {
					name: "A conexão deu uma pausa.",
					exact: true,
				}),
			).toBeVisible({ timeout: 18000 });
			await expect(pendingSlider(p)).toBeHidden();
			await p.unroute("**/api/contacts");
			await p
				.getByRole("button", { name: "Tentar novamente", exact: true })
				.click();
			await expect(p.locator(".courier-workspace")).toBeVisible({
				timeout: 15000,
			});
			assert.equal(writes, 0);
			await p.context().close();
		},
	);
	await check(
		"settings failure does not release actions with an old attention threshold",
		async () => {
			const p = await page();
			await p.goto(origin);
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await p.route("**/api/settings", (route) =>
				route.fulfill({
					status: 503,
					json: { code: "unavailable", message: "Controlled settings failure" },
				}),
			);
			await hide(p);
			await show(p);
			await expect(
				p.getByRole("heading", {
					name: "A conexão deu uma pausa.",
					exact: true,
				}),
			).toBeVisible({ timeout: 15000 });
			await expect(pendingSlider(p)).toHaveCount(0);
			await p.unroute("**/api/settings");
			await p
				.getByRole("button", { name: "Tentar novamente", exact: true })
				.click();
			await expect(p.locator(".courier-workspace")).toBeVisible({
				timeout: 15000,
			});
			await p.context().close();
		},
	);
	if (api)
		await check(
			"valid push opens its exact contact and does not become a stale banner later",
			async () => {
				const p = await page();
				const contact = store
					.list()
					.find((c) => c.status === "pending" && c.storeId === "jardim");
				await p.goto(
					origin + "/?contact=" + contact.id + "&operation=" + store.sessionId,
				);
				await expect(p.locator("#contact-heading")).toContainText(
					contact.reference,
				);
				assert.equal(new URL(p.url()).search, "");
				await hide(p);
				await show(p);
				await expect(p.locator("#contact-heading")).toContainText(
					contact.reference,
				);
				await expect(p.locator(".courier-target-notice")).toHaveCount(0);
				await p.context().close();
			},
		);

	await check(
		"bfcache restoration revalidates and stale push URL is consumed once",
		async () => {
			const p = await page();
			await p.goto(
				origin +
					"/?participant=central&contact=old&operation=00000000-0000-4000-8000-000000000001",
			);
			await expect(p.locator(".courier-target-notice")).toContainText(
				"já terminou",
			);
			await expect
				.poll(() => new URL(p.url()).search)
				.toBe("?participant=central");
			await p
				.getByRole("button", { name: "Fechar aviso", exact: true })
				.click();
			await p.evaluate(() =>
				window.dispatchEvent(
					new PageTransitionEvent("pageshow", { persisted: true }),
				),
			);
			await expect(p.locator(".courier-workspace")).toBeVisible({
				timeout: 15000,
			});
			await expect(p.locator(".courier-target-notice")).toHaveCount(0);
			await p.reload();
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await expect(p.locator(".courier-target-notice")).toHaveCount(0);
			await p.context().close();
		},
	);
	await check(
		"header is smaller and full 40-character references fit without clipping on mobile and desktop",
		async () => {
			const p = await page();
			const references = [
				"1234567890123456789012345678901234567890",
				"PEDIDO-ABCDEFGHIJ-1234567890-ABCDEFGHIJX",
			];
			let reference = references[0];
			await p.route("**/api/contacts", async (route) => {
				const response = await route.fetch();
				const snapshot = await response.json();
				const first = snapshot.contacts.find((c) => c.status === "pending");
				first.reference = reference;
				await route.fulfill({ response, json: snapshot });
			});
			for (reference of references) {
				for (const width of [320, 390, 768]) {
					await p.setViewportSize({ width, height: 844 });
					await p.goto(origin);
					await expect(p.locator(".courier-workspace")).toBeVisible();
					await expect(p.locator("#contact-heading")).toContainText(reference);
					await p.evaluate(() => document.fonts.ready);
					const measurements = await p.evaluate(() => {
						const heading = document.querySelector("#contact-heading");
						const card = heading.closest(".contact-card");
						return {
							overflow: document.documentElement.scrollWidth > innerWidth,
							headingOverflow: heading.scrollWidth > heading.clientWidth,
							cardOverflow: card.scrollWidth > card.clientWidth,
							greeting: parseFloat(
								getComputedStyle(document.querySelector(".user-name")).fontSize,
							),
							controls: Array.from(
								document.querySelectorAll(".courier-header-actions button"),
								(el) => ({
									width: el.getBoundingClientRect().width,
									icon: el.querySelector("svg")?.getBoundingClientRect().width,
								}),
							),
						};
					});
					assert.equal(
						measurements.overflow,
						false,
						JSON.stringify(measurements),
					);
					assert.equal(
						measurements.headingOverflow,
						false,
						JSON.stringify(measurements),
					);
					assert.equal(
						measurements.cardOverflow,
						false,
						JSON.stringify(measurements),
					);

					assert.ok(measurements.greeting <= 20);
					assert.ok(
						measurements.controls.every(
							(c) => c.width >= 48 && c.width <= 48.1 && c.icon <= 20,
						),
						JSON.stringify(measurements),
					);
					await p.screenshot({
						path:
							output +
							"/long-reference-" +
							references.indexOf(reference) +
							"-" +
							width +
							".png",
					});
				}
			}
			await p.context().close();
		},
	);

	if (api)
		await check(
			"operation reset while hidden discards old state and exposes the current snapshot",
			async () => {
				const p = await page();
				await p.goto(origin);
				await expect(p.locator(".courier-workspace")).toBeVisible();
				await hide(p);
				store.reset("empty");
				await show(p);
				await expect(
					p.getByText("Por aqui, tudo em dia.", { exact: true }),
				).toBeVisible({ timeout: 15000 });
				await expect(
					p.locator(".pending-section .conversation-item"),
				).toHaveCount(0);
				await p.context().close();
			},
		);
	assert.deepEqual(report.errors, []);
} finally {
	await writeFile(
		output + "/report.json",
		JSON.stringify(report, null, 2) + "\n",
	);
	await browser?.close();
	preview?.kill("SIGTERM");
	if (api) await api.close();
}
