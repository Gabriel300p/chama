import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium, expect } from "playwright/test";
import { createContactServer } from "../../apps/api/src/server.ts";
import { ContactStore } from "../../packages/mock/src/store.ts";

const origin = process.env.CHAMA_RECOVERY_ORIGIN ?? "http://127.0.0.1:51946";
const base = process.env.CHAMA_RECOVERY_BASE ?? "/entregador/";
const output =
	process.env.CHAMA_RECOVERY_OUTPUT ??
	"docs/evidence/courier-finalization/recovery/local";
await mkdir(output, { recursive: true });
let app, preview, browser;
const report = {
	origin,
	checks: [],
	axe: [],
	metrics: {},
	errors: [],
	scope:
		"Controlled read failures in the browser; no mutation of the public operation. Physical installation and delivery are separate.",
};
async function check(name, run) {
	await run();
	report.checks.push(name);
	console.log("PASS", name);
}
async function context() {
	const c = await browser.newContext({
		viewport: { width: 390, height: 844 },
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	await c.addInitScript(() =>
		Object.defineProperty(Notification, "permission", { get: () => "denied" }),
	);
	c.on("page", (p) => p.on("pageerror", (e) => report.errors.push(e.message)));
	return c;
}
async function axe(page, label) {
	const r = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	report.axe.push({ label, violations: r.violations.map((v) => v.id) });
	assert.equal(
		r.violations.length,
		0,
		JSON.stringify(r.violations.map((v) => v.id)),
	);
}
async function refresh(p) {
	await p.evaluate(() => window.dispatchEvent(new Event("online")));
}
const failure = (route) =>
	route.fulfill({
		status: 503,
		json: { code: "unavailable", message: "Controlled interruption" },
	});
try {
	if (!process.env.CHAMA_RECOVERY_ORIGIN) {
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
				CHAMA_PORTFOLIO_PREVIEW_PORT: "51946",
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
		executablePath: "/tmp/chama-architecture-browser/chrome",
		chromiumSandbox: true,
	});
	const anchor = await browser.newContext();
	await anchor.newPage();
	await check(
		"initial failures use the illustration and retry; image failure never hides explanation or action",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.route("**/api/contacts", failure);
			await p.goto(origin + base, { waitUntil: "domcontentloaded" });
			await expect(p.locator(".courier-skeleton")).toBeVisible();
			await expect(
				p.getByRole("heading", {
					name: "A conexão deu uma pausa.",
					exact: true,
				}),
			).toBeVisible({ timeout: 16000 });
			await expect(p.locator(".courier-error")).toHaveCount(0);
			await expect(
				p.getByText("Por aqui, tudo em dia.", { exact: true }),
			).toHaveCount(0);
			await axe(p, "initial recovery");
			await p.screenshot({ path: `${output}/initial-error-390.png` });
			await p.route("**/assets/reconnecting*", (route) => route.abort());
			await p.evaluate(() => {
				const image = document.querySelector(".courier-recovery-state img");
				image.src += "?failure=1";
			});
			await expect(p.locator(".courier-recovery-state img")).toBeHidden();
			await expect(
				p.getByRole("button", { name: "Tentar novamente", exact: true }),
			).toBeVisible();
			await p.unroute("**/api/contacts");
			await p
				.getByRole("button", { name: "Tentar novamente", exact: true })
				.click();
			await expect(p.locator(".courier-workspace")).toBeVisible();
			await c.close();
		},
	);
	await check(
		"a transient retry succeeds without replacing loaded contacts or flashing an error view",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.goto(origin + base, { waitUntil: "domcontentloaded" });
			await expect(p.locator(".courier-workspace")).toBeVisible();
			let count = 0;
			await p.route("**/api/contacts", (route) =>
				++count === 1 ? failure(route) : route.continue(),
			);
			await refresh(p);
			await expect.poll(() => count).toBeGreaterThanOrEqual(2);
			await expect(p.locator(".courier-recovery-state")).toHaveCount(0);
			await expect(p.locator(".courier-recovery-notice")).toHaveCount(0);
			await c.close();
		},
	);
	await check(
		"a sustained interruption replaces the empty illustration, preserves history and recovers automatically",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.route("**/api/contacts", async (route) => {
				const response = await route.fetch(),
					data = await response.json();
				data.contacts = data.contacts.map((contact) => ({
					...contact,
					status: "attended",
					attendedAt: contact.attendedAt ?? contact.createdAt,
				}));
				await route.fulfill({ json: data });
			});
			await p.goto(origin + base, { waitUntil: "domcontentloaded" });
			await expect(
				p.getByText("Por aqui, tudo em dia.", { exact: true }),
			).toBeVisible();
			const before = await p
				.locator(".history-section .conversation-item")
				.count();
			await p.unroute("**/api/contacts");
			await p.route("**/api/contacts", failure);
			await refresh(p);
			await delay(2500);
			await expect(p.locator(".courier-recovery-state")).toHaveCount(0);
			await expect(
				p.getByRole("heading", {
					name: "A conexão deu uma pausa.",
					exact: true,
				}),
			).toBeVisible({ timeout: 10000 });
			await expect(
				p.getByText("Por aqui, tudo em dia.", { exact: true }),
			).toHaveCount(0);
			assert.ok(
				(await p.locator(".history-section .conversation-item").count()) >=
					Math.min(before, 1),
			);
			await axe(p, "cached empty recovery");
			await p.screenshot({ path: `${output}/cached-empty-390.png` });
			await p.unroute("**/api/contacts");
			await expect(p.locator(".courier-recovery-state")).toHaveCount(0, {
				timeout: 24000,
			});
			await c.close();
		},
	);
	await check(
		"selected contacts keep focus through interruption, with one sober notice after the grace period",
		async () => {
			const c = await context(),
				p = await c.newPage();
			await p.goto(origin + base, { waitUntil: "domcontentloaded" });
			await expect(p.locator(".courier-workspace")).toBeVisible();
			const row = p.locator(".history-section .conversation-item").first();
			await row.click();
			const name = await p.locator("#contact-heading").textContent();
			await p.route("**/api/contacts", failure);
			await refresh(p);
			await delay(2000);
			await expect(p.locator(".courier-recovery-notice")).toHaveCount(0);
			await expect(p.locator(".courier-recovery-notice")).toBeVisible({
				timeout: 10000,
			});
			await expect(p.locator("#contact-heading")).toHaveText(name);
			await expect(p.locator(".courier-recovery-state")).toHaveCount(0);
			await expect(p.locator(".courier-error")).toHaveCount(0);
			await axe(p, "selected contact recovery");
			await p.screenshot({ path: `${output}/selected-recovery-390.png` });
			await p.unroute("**/api/contacts");
			await refresh(p);
			await expect(p.locator(".courier-recovery-notice")).toHaveCount(0);
			await expect(p.locator("#contact-heading")).toHaveText(name);
			const before = await p.locator("*").count();
			for (let i = 0; i < 20; i++) {
				await row.click();
				await row.click();
			}
			await expect(p.locator("#contact-heading")).toBeVisible();
			const after = await p.locator("*").count();
			report.metrics.focusCycles = {
				cycles: 20,
				domBefore: before,
				domAfter: after,
			};
			assert.ok(after - before < 30);
			await c.close();
		},
	);

	if (app)
		await check(
			"a lost confirmation response is reconciled without resending the mutation",
			async () => {
				const c = await context(),
					p = await c.newPage();
				await p.goto(origin + base, { waitUntil: "domcontentloaded" });
				await expect(p.locator(".courier-workspace")).toBeVisible();
				let calls = 0;
				await p.route("**/api/contacts/*/confirm", async (route) => {
					calls++;
					const result = await route.fetch();
					assert.equal(result.status(), 200);
					await route.abort();
				});
				await p
					.locator(".cd-card[data-top='1'] [role='slider']")
					.press("Enter");
				await expect(
					p.locator(".cd-card[data-top='1'] .history-confirmed-status"),
				).toBeVisible({ timeout: 12000 });
				await refresh(p);
				assert.equal(calls, 1);
				report.metrics.lostConfirmation = {
					mutationCalls: calls,
					serverReconciled: true,
				};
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
