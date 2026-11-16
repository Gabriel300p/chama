import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import https from "node:https";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";
import { expect } from "playwright/test";

const origin = "https://pure-pandora.tail323ebb.ts.net:24443";
const hostAddress = process.env.CHAMA_TAILNET_IP ?? "100.64.50.73";
const root = "output/push-preview/current";
const output = "docs/evidence/courier-push";
const checks = [];
const request = (path, input) =>
	new Promise((resolve, reject) => {
		const req = https.request(
			`${origin}${path}`,
			{
				method: input === undefined ? "GET" : "POST",
				headers:
					input === undefined ? {} : { "Content-Type": "application/json" },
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
		req.end(input === undefined ? undefined : JSON.stringify(input));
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
try {
	const pcContext = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		reducedMotion: "reduce",
	});
	const phoneContext = await browser.newContext({
		viewport: { width: 390, height: 844 },
		reducedMotion: "reduce",
	});
	for (const context of [pcContext, phoneContext])
		context.on("page", (page) =>
			page.on("pageerror", (error) => errors.push(error.message)),
		);
	const pc = await pcContext.newPage();
	const phone = await phoneContext.newPage();
	await pc.goto(`${origin}/loja/`);
	await expect(
		pc.getByRole("button", { name: "Conectar entregador" }),
	).toHaveCount(0);
	await pc.goto(`${origin}/entregador/`);
	await pc.getByRole("button", { name: "QR Code", exact: true }).click();
	const invitationUrl = await pc
		.getByRole("textbox", { name: "Link do convite" })
		.inputValue();
	assert.ok(invitationUrl.startsWith(`${origin}/entregador/`));
	await phone.goto(invitationUrl);
	await expect(
		phone.getByRole("dialog", { name: "O Chama vai com você" }),
	).toBeVisible();
	await expect(
		phone.getByRole("button", { name: "Ativar notificações", exact: true }),
	).toBeEnabled();
	assert.equal(await phone.evaluate(() => isSecureContext), true);
	assert.ok(!phone.url().includes("convite="));
	const worker = await phone.evaluate(async () => {
		const registration = await navigator.serviceWorker.ready;
		return { scope: registration.scope, script: registration.active.scriptURL };
	});
	assert.equal(worker.scope, `${origin}/entregador/`);
	assert.equal(worker.script, `${origin}/entregador/sw.js`);
	await phone.screenshot({
		path: `${output}/private-activation-390.png`,
		mask: [phone.getByRole("textbox", { name: "Convite de conexão" })],
	});
	await pc.goto(`${origin}/admin/configuracoes`);
	const minutes = pc.getByRole("spinbutton", {
		name: "Tempo de atenção, em minutos",
	});
	await expect(minutes).toHaveValue("15");
	async function saveMinutes(value) {
		await minutes.fill(String(value));
		const button = minutes
			.locator("xpath=ancestor::form")
			.getByRole("button", { name: "Salvar alterações" });
		const response = pc.waitForResponse(
			(response) =>
				response.url().endsWith("/api/settings/attention") &&
				response.request().method() === "POST",
		);
		await button.click();
		assert.equal((await response).status(), 200);
		await expect(button).toBeDisabled();
		await expect(minutes).toHaveValue(String(value));
		assert.equal(
			JSON.parse((await request("/api/settings")).bytes).settings
				.attentionMinutes,
			value,
		);
	}
	try {
		await saveMinutes(1);
		await saveMinutes(15);
	} finally {
		const state = JSON.parse((await request("/api/settings")).bytes);
		if (state.settings.attentionMinutes === 1)
			await request("/api/settings/attention", {
				sessionId: state.sessionId,
				minutes: 15,
			});
	}
	assert.deepEqual(errors, []);
	await writeFile(
		`${output}/private-readback.json`,
		`${JSON.stringify({ origin, release, checkedAt: new Date().toISOString(), checks, pushConfigured: true, privateKeyExposed: false, otherServeHandlersPreserved: true, browser: { secureContext: true, invitationAcrossContexts: true, inviteScrubbed: true, adminAttentionSavedAndRestored: true, worker, errors }, physicalDeviceDeliveryVerified: false }, null, 2)}\n`,
	);
} finally {
	await browser.close();
}
console.log(
	"PASS private HTTPS artifact, live API, invitation, worker scope, Admin settings and preserved handlers",
);
