import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const url = process.env.CHAMA_QA_ENTREGADOR_URL ?? "http://localhost:51931/";
const output =
	process.env.CHAMA_QA_OUTPUT ?? "output/playwright/courier-review";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
});
const context = await browser.newContext({
	locale: "pt-BR",
	timezoneId: "UTC",
	reducedMotion: "reduce",
	viewport: { width: 390, height: 844 },
});
const page = await context.newPage();
const errors = [];
const checks = [];
const audits = [];
page.on("pageerror", (e) => errors.push(e.message));
const snapshot = () =>
	page.evaluate(async () => await (await fetch("/api/contacts")).json());
try {
	await page.goto(url);
	await expect(page.locator("#contact-heading")).toBeVisible();
	await expect(page.locator(".user-name")).toContainText("Gabriel");
	await page.evaluate(() => document.fonts.ready);
	const seeded = await snapshot();
	assert.deepEqual(
		new Set(seeded.contacts.map((c) => c.store)),
		new Set(["Z Deli", "Holy Burger", "Osnir Hamburger"]),
	);
	for (const width of [320, 360, 390, 430]) {
		await page.setViewportSize({ width, height: 844 });
		await expect
			.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
			.toBeLessThanOrEqual(width);
		const install = await page
			.getByRole("button", { name: "Instalar app", exact: true })
			.boundingBox();
		const bell = await page.locator(".notice-trigger").boundingBox();
		const greeting = await page.locator(".user-name").boundingBox();
		assert(install && bell && greeting);
		assert(greeting.x + greeting.width <= install.x + 1);
		assert(bell.x + bell.width <= width);
		await page.screenshot({
			path: `${output}/screen-${width}.png`,
			fullPage: true,
		});
	}
	const axe = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	audits.push({
		name: "screen",
		violations: axe.violations.map((v) => ({
			id: v.id,
			nodes: v.nodes.map((n) => n.target),
		})),
	});
	assert.deepEqual(audits[0].violations, []);
	checks.push(
		"Approved dark interface, three restaurant brands, 320/360/390/430px without overflow or header collisions; accessibility audit",
	);
	const original = await page.locator("#contact-heading").textContent();
	await page
		.getByRole("button", { name: "Próximo contato", exact: true })
		.click();
	await expect(page.locator("#contact-heading")).not.toHaveText(original);
	await page
		.getByRole("button", { name: "Contato anterior", exact: true })
		.click();
	await expect(page.locator("#contact-heading")).toHaveText(original);
	await expect(page.locator("#history-conversations li")).toHaveCount(3);
	await page
		.getByRole("button", { name: "Ver mais conversas", exact: true })
		.click();
	await expect(page.locator("#history-conversations li")).toHaveCount(13);
	await page.locator("#history-conversations .queue-row").first().click();
	await expect(
		page.getByText("Horários de Brasília · UTC−3", { exact: true }),
	).toBeVisible();
	await expect(
		page.locator(".contact-history-summary .timeline-date"),
	).toHaveCount(2);
	checks.push(
		"Carousel changes selection; older history loads on demand; confirmed contact exposes Brasília timestamps",
	);
	await page.goto(url);
	await expect(page.locator("#contact-heading")).toBeVisible();
	const setAttention = async (minutes) =>
		page.evaluate(async (minutes) => {
			const state = await (await fetch("/api/settings")).json();
			const response = await fetch("/api/settings/attention", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ sessionId: state.sessionId, minutes }),
			});
			if (!response.ok) throw Error(`attention ${response.status}`);
		}, minutes);
	await setAttention(999);
	await expect(
		page.locator(".cd-item:not([aria-hidden=true]) .wait.attention"),
	).toHaveCount(0);
	await setAttention(1);
	await expect(page.locator(".wait.attention").first()).toBeVisible();
	await setAttention(15);
	const reference = "NOTICE-" + Date.now().toString(36);
	await page.evaluate(async (reference) => {
		const state = await (await fetch("/api/contacts")).json();
		const r = await fetch("/api/contacts", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				sessionId: state.sessionId,
				storeId: "jardim",
				operationId: reference,
				data: {
					reference,
					phone: "11900000003",
					contactName: "Beatriz",
					message: "Combinar a retirada no balcão lateral.",
				},
			}),
		});
		if (!r.ok) throw Error(`create ${r.status}`);
	}, reference);
	await expect(page.locator(".pending-contact-list")).toContainText(reference);
	await page
		.getByRole("button", { name: /Notificações, \d+ não lidas/ })
		.click();
	await page.locator(".notice-row").filter({ hasText: reference }).click();
	await expect(page.locator("#contact-heading")).toContainText(reference);
	assert.equal(
		(await snapshot()).contacts.find((c) => c.reference === reference).status,
		"pending",
	);
	checks.push(
		"Shared attention setting updates the interface; arrival creates an internal notification; reading selects the order without confirming it",
	);
	assert.deepEqual(errors, []);
} finally {
	await writeFile(
		`${output}/report.json`,
		JSON.stringify(
			{
				observedAt: new Date().toISOString(),
				url,
				checks,
				audits,
				errors,
				physicalPhone: false,
			},
			null,
			2,
		),
	);
	await browser.close();
}
