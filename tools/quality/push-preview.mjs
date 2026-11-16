import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import https from "node:https";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = "https://pure-pandora.tail323ebb.ts.net:24443";
const hostAddress = process.env.CHAMA_TAILNET_IP ?? "100.64.50.73";
const root = "output/push-preview/current";
const output =
	process.env.CHAMA_PUSH_LIVE_OUTPUT ??
	"docs/evidence/courier-push/history-motion/live";
await mkdir(output, { recursive: true });
const checks = [];
const request = (path) =>
	new Promise((resolve, reject) => {
		const req = https.get(
			`${origin}${path}`,
			{
				lookup: (_host, options, callback) =>
					options.all
						? callback(null, [{ address: hostAddress, family: 4 }])
						: callback(null, hostAddress, 4),
			},
			(response) => {
				const chunks = [];
				response.on("data", (chunk) => chunks.push(chunk));
				response.on("end", () =>
					resolve({
						status: response.statusCode,
						headers: response.headers,
						bytes: Buffer.concat(chunks),
					}),
				);
			},
		);
		req.on("error", reject);
		req.setTimeout(10000, () => req.destroy(new Error("Readback timeout")));
	});
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const release = JSON.parse((await request("/release.json")).bytes);
for (const path of [
	"/loja/index.html",
	"/entregador/index.html",
	"/admin/index.html",
	"/entregador/sw.js",
	"/entregador/manifest.webmanifest",
]) {
	const result = await request(path);
	assert.equal(result.status, 200);
	assert.equal(hash(result.bytes), hash(await readFile(root + path)));
	if (path.endsWith("sw.js"))
		assert.match(result.headers["content-type"], /javascript/);
	checks.push({ path, sha256: hash(result.bytes) });
}
const configuration = JSON.parse(
	(await request("/api/push/configuration")).bytes,
);
assert.equal(configuration.enabled, true);
assert.equal(configuration.publicKey.length, 87);
assert.deepEqual(
	Object.keys(configuration).sort(),
	["enabled", "publicKey", "sessionId"].sort(),
);
const settings = JSON.parse((await request("/api/settings")).bytes);
const apiPid = execFileSync(
	"systemctl",
	["show", "chama-push-api-preview.service", "--property=MainPID", "--value"],
	{ encoding: "utf8" },
).trim();
const before = JSON.parse(
	await readFile("/root/.cache/chama-push-serve-before.json", "utf8"),
);
const after = JSON.parse(
	execFileSync("tailscale", ["serve", "status", "--json"], {
		encoding: "utf8",
	}),
);
delete after.TCP["24443"];
delete after.Web["pure-pandora.tail323ebb.ts.net:24443"];
assert.deepEqual(after, before);
const browser = await chromium.launch({
	executablePath:
		process.env.CHAMA_CHROME ?? "/tmp/chama-architecture-browser/chrome",
	chromiumSandbox: true,
	args: [
		`--host-resolver-rules=MAP pure-pandora.tail323ebb.ts.net ${hostAddress}`,
	],
});
const errors = [];
const layouts = [];
let worker;
let previousDeckVerified = false;
let drawerOverflow;
let mountedHistoryRows;
let historyDismissed = false;
try {
	const context = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		locale: "pt-BR",
	});
	context.on("page", (page) =>
		page.on("pageerror", (error) => errors.push(error.message)),
	);
	const page = await context.newPage();
	await page.goto(`${origin}/loja/`);
	await expect(
		page.getByRole("button", { name: "Conectar entregador" }),
	).toHaveCount(0);
	await page.goto(`${origin}/entregador/`);
	await expect(
		page.getByRole("dialog", { name: "Receba os avisos" }),
	).toBeVisible();
	await page.getByRole("button", { name: "Agora não", exact: true }).click();
	// Granting only clipboard at context creation implicitly denies other permissions.
	// Keep the native entry state intact, then grant clipboard for the copy check.
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	for (const width of [320, 390, 768]) {
		await page.setViewportSize({ width, height: 844 });
		await page.evaluate(() => document.fonts.ready);
		const qr = page.getByRole("button", {
			name: "Instalar app ou abrir QR Code",
			exact: true,
		});
		const layout = await qr.evaluate((el) => {
			const r = el.getBoundingClientRect();
			const s = getComputedStyle(el);
			const greeting = document
				.querySelector(".user-name")
				.getBoundingClientRect();
			return {
				width: innerWidth,
				qrWidth: r.width,
				qrHeight: r.height,
				radius: s.borderRadius,
				text: el.textContent.trim(),
				color: s.color,
				overlap: greeting.right > r.left,
				overflow: document.documentElement.scrollWidth > innerWidth,
			};
		});
		assert.equal(layout.qrWidth, layout.qrHeight);
		assert.equal(layout.radius, "50%");
		assert.equal(layout.text, "");
		assert.equal(layout.overlap, false);
		assert.equal(layout.overflow, false);
		layouts.push(layout);
		await page.screenshot({
			path: `${output}/header-${width}.png`,
			clip: { x: 0, y: 0, width, height: 110 },
		});
	}
	await page.setViewportSize({ width: 390, height: 844 });
	await page
		.getByRole("button", { name: "Instalar app ou abrir QR Code", exact: true })
		.click();
	const drawer = page.getByRole("dialog", { name: "No seu celular" });
	await expect(drawer).toBeVisible();
	const input = drawer.getByRole("textbox", { name: "Link do Entregador" });
	const link = await input.inputValue();
	drawerOverflow = await drawer.evaluate((el) => {
		el.scrollTop = 100;
		const body = el.querySelector(".qr-drawer-body");
		return {
			outer: el.scrollTop,
			inner: body.scrollHeight - body.clientHeight,
		};
	});
	assert.deepEqual(drawerOverflow, { outer: 0, inner: 0 });
	assert.ok(link.startsWith(`${origin}/entregador/`));
	assert.match(link, /#convite=[a-f0-9]{48}$/);
	await drawer
		.getByRole("button", { name: "Copiar link", exact: true })
		.click();
	await expect(
		drawer.getByText("Link copiado.", { exact: true }),
	).toBeVisible();
	assert.equal(await page.evaluate(() => navigator.clipboard.readText()), link);
	assert.equal(
		await page
			.getByRole("button", {
				name: /Gerar novo|Avisos no celular/,
			})
			.count(),
		0,
	);
	await page.screenshot({
		path: `${output}/qr-drawer-390.png`,
		mask: [input, page.locator(".qr-image")],
	});
	await page
		.getByRole("button", { name: "Fechar QR Code", exact: true })
		.click();
	await expect(
		page.getByRole("button", {
			name: "Instalar app ou abrir QR Code",
			exact: true,
		}),
	).toBeFocused();
	await expect(
		page.getByRole("heading", { name: "Conversas anteriores", exact: true }),
	).toBeVisible();
	await expect(
		page.getByRole("heading", { name: "Conversas recentes", exact: true }),
	).toHaveCount(0);
	const history = page.locator(".history-section .conversation-item");
	if (await history.count()) {
		const total = Number(await page.locator("#history-count").textContent());
		await history.first().click();
		await expect(history.first()).toHaveAttribute("aria-current", "true");
		await expect(
			history.first().getByText("Em foco", { exact: true }),
		).toBeVisible();
		await expect(page.locator(".cd-count")).toContainText(
			String(total).padStart(2, "0"),
		);
		await page.screenshot({ path: `${output}/history-focus-390.png` });
		if (total > 1) {
			const active = page.locator(
				'.history-section .conversation-item[aria-current="true"]',
			);
			const before = await active.innerText();
			await page
				.getByRole("button", { name: "Próximo contato", exact: true })
				.click();
			await expect.poll(() => active.innerText()).not.toBe(before);
			await expect(active.getByText("Em foco", { exact: true })).toBeVisible();
			mountedHistoryRows = await history.count();
			assert.ok(mountedHistoryRows <= 32);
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
			await expect(active).toHaveCount(0);
			if (
				await page
					.locator('.courier-workspace[data-has-pending="false"]')
					.count()
			)
				await expect(page.locator(".pending-section")).toHaveCount(0);
			await page.screenshot({ path: `${output}/empty-390.png` });
			historyDismissed = true;
		}
		previousDeckVerified = true;
	}
	const phoneContext = await browser.newContext({
		viewport: { width: 390, height: 844 },
		reducedMotion: "reduce",
	});
	const phone = await phoneContext.newPage();
	phone.on("pageerror", (error) => errors.push(error.message));
	await phone.goto(link);
	await expect(
		phone.getByRole("dialog", { name: "Receba os avisos" }),
	).toBeVisible();
	await expect(
		phone.getByRole("button", { name: "Permitir notificações", exact: true }),
	).toBeEnabled();
	assert.equal(await phone.evaluate(() => isSecureContext), true);
	assert.ok(!phone.url().includes("convite="));
	worker = await phone.evaluate(async () => {
		const r = await navigator.serviceWorker.ready;
		return { scope: r.scope, script: r.active.scriptURL };
	});
	assert.equal(worker.scope, `${origin}/entregador/`);
	assert.equal(worker.script, `${origin}/entregador/sw.js`);
	await phone.screenshot({ path: `${output}/permission-entry-390.png` });
	await expect(
		phone.getByRole("button", { name: /Avisos no celular/ }),
	).toHaveCount(0);
	assert.deepEqual(
		JSON.parse((await request("/api/settings")).bytes),
		settings,
	);
	assert.equal(
		execFileSync(
			"systemctl",
			[
				"show",
				"chama-push-api-preview.service",
				"--property=MainPID",
				"--value",
			],
			{ encoding: "utf8" },
		).trim(),
		apiPid,
	);
	assert.deepEqual(errors, []);
	await writeFile(
		`${output}/readback.json`,
		`${JSON.stringify({ origin, release, checkedAt: new Date().toISOString(), checks, layouts, worker, previousDeckVerified, drawerOverflow, mountedHistoryRows, historyDismissed, inlineCopyVerified: true, invitationScrubbed: true, settingsUnchanged: true, apiProcessPreserved: true, otherServeHandlersPreserved: true, physicalDeviceDeliveryVerified: false, errors }, null, 2)}\n`,
	);
} finally {
	await browser.close();
}
console.log(
	"PASS private artifact, responsive QR drawer, inline copy, previous focus, entry permission and scoped worker; API/settings preserved",
);
