import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { verifyAdmin } from "./admin-browser.mjs";
import { verifyAdminSettings } from "./admin-settings-browser.mjs";
import { verifyRequester } from "./requester-browser.mjs";

const OUTPUT = "output/playwright/chama-ui-review/after";
const PORT_OFFSET = Number(process.env.CHAMA_QA_PORT_OFFSET ?? 0);
const Origins = Object.fromEntries(
	Object.entries({ loja: 4320, entregador: 4321, admin: 4322 }).map(
		([app, port]) => [app, `http://localhost:${port + PORT_OFFSET}`],
	),
);
const results = [];
const errors = [];
await mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
	downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
});
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	locale: "pt-BR",
	reducedMotion: "reduce",
});
context.on("page", (page) =>
	page.on("pageerror", (error) => errors.push(error.message)),
);
const page = await context.newPage();
async function check(name, run) {
	try {
		await run();
		results.push({ name, passed: true });
		console.log(`PASS ${name}`);
	} catch (error) {
		results.push({ name, passed: false, error: error.message });
		await page.screenshot({
			path: `${OUTPUT}/failure-${results.length}.png`,
			fullPage: true,
		});
		throw error;
	}
}
async function visit(app, query = "") {
	await page.bringToFront();
	const target = new URL(`${Origins[app]}/${query}`);
	if (!target.searchParams.has("scenario"))
		target.searchParams.set("scenario", "normal");
	await page.goto(target.toString());
	await page.locator(".loading-state").waitFor({ state: "detached" });
	await page.waitForTimeout(650);
}
async function audit(name) {
	const report = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
		.analyze();
	await writeFile(
		`${OUTPUT}/axe-${name}.json`,
		JSON.stringify(report.violations, null, 2),
	);
	assert.equal(
		report.violations.length,
		0,
		report.violations
			.map(
				(v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
			)
			.join("\n"),
	);
}
try {
	await check(
		"Layouts responsivos e acessibilidade das três aplicações",
		async () => {
			for (const [app, sizes] of Object.entries({
				loja: [
					[1440, 1000],
					[1024, 768],
					[390, 844],
				],
				entregador: [
					[390, 844],
					[360, 740],
				],
				admin: [
					[1440, 1000],
					[1024, 768],
					[390, 844],
				],
			})) {
				for (const [width, height] of sizes) {
					await page.setViewportSize({ width, height });
					await visit(app);
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
						`${app} overflow ${width}`,
					);
					await page.screenshot({
						path: `${OUTPUT}/${app}-${width}.png`,
						fullPage: app !== "entregador",
					});
					if (app === "entregador") {
						const action = await page.locator(".confirm-trigger").boundingBox();
						const panel = await page.locator(".contact-sheet").boundingBox();
						assert(
							action.y + action.height <= panel.y,
							"Ações não podem ser cobertas pela lista no cenário inicial",
						);
					}
					await audit(`${app}-${width}`);
					console.log(`AUDIT ${app} ${width}`);
				}
			}
		},
	);
	await check("Solicitante: fluxos da versão reconstruída", () =>
		verifyRequester({
			page,
			origin: Origins.loja,
			output: `${OUTPUT}/requester`,
		}),
	);
	await check(
		"Entregador: lista parcialmente visível, expansão e seleção",
		async () => {
			await page.setViewportSize({ width: 390, height: 844 });
			await visit("entregador", "?scenario=incoming");
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1042" }),
			).toBeVisible();
			const sheet = await page.locator(".contact-sheet").boundingBox();
			assert(
				sheet.y > 600 && sheet.y < 660,
				"Lista deve ocupar a base da tela",
			);
			const row = await page.locator(".sheet-row").first().boundingBox();
			assert(
				row.y < 844 && row.y + row.height > sheet.y,
				"Primeiro contato deve ser visível sem abrir a lista",
			);
			await page
				.getByRole("button", { name: "Expandir lista", exact: true })
				.click();
			await expect(page.locator(".contact-sheet")).toHaveAttribute(
				"data-expanded",
				"true",
			);
			await page
				.locator(".sheet-row")
				.filter({ hasText: "Pedido 1043" })
				.click();
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1043" }),
			).toBeVisible();
			await expect(page.locator(".contact-sheet")).toHaveAttribute(
				"data-expanded",
				"false",
			);
			await expect(
				page.getByText("Chegou mais um contato. Veja na lista abaixo."),
			).toBeVisible({ timeout: 20000 });
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1043" }),
			).toBeVisible();
			await expect(
				page.getByRole("link", { name: "Ligar para a loja" }),
			).toHaveAttribute("href", "tel:+5511900000001");
		},
	);
	await check(
		"Entregador: diálogo, cancelamento e confirmação explícita",
		async () => {
			const trigger = page.getByRole("button", {
				name: "Já falei com a loja",
			});
			await trigger.click();
			await audit("entregador-confirmacao");
			await page
				.getByRole("button", { name: "Ainda não", exact: true })
				.click();
			await expect(trigger).toBeFocused();
			await trigger.click();
			await page
				.getByRole("button", { name: "Sim, já falei", exact: true })
				.click();
			await expect(page.getByText("Conversa confirmada!")).toBeVisible();
			await page
				.getByRole("button", { name: "Expandir lista", exact: true })
				.click();
			await page.getByRole("button", { name: /^Atendidos/ }).click();
			await expect(
				page.locator(".sheet-row").filter({ hasText: "Pedido 1043" }),
			).toBeVisible();
			await page.getByRole("button", { name: "Ver mais contatos" }).click();
			await expect(page.locator(".sheet-row")).toHaveCount(40);
			await page.locator(".sheet-scroll").evaluate((el) => el.scrollTo(0, 0));
			await page.screenshot({
				path: `${OUTPUT}/entregador-atendidos.png`,
				fullPage: true,
			});
		},
	);
	await check("Entregador: gesto de arrastar e mensagem longa", async () => {
		await visit("entregador", "?scenario=long");
		const handle = await page.locator("[data-vaul-handle]").boundingBox();
		assert(handle);
		await page.mouse.move(
			handle.x + handle.width / 2,
			handle.y + handle.height / 2,
		);
		await page.mouse.down();
		await page.mouse.move(195, 120, { steps: 20 });
		await page.mouse.up();
		await expect(page.locator(".contact-sheet")).toHaveAttribute(
			"data-expanded",
			"true",
		);
		await page.getByRole("button", { name: "Recolher lista" }).click();
		await page
			.getByRole("button", { name: "Já falei com a loja" })
			.scrollIntoViewIfNeeded();
		await page.getByRole("button", { name: "Já falei com a loja" }).click();
		await expect(
			page.getByRole("dialog", { name: "Já conseguiu falar com a loja?" }),
		).toBeVisible();
		await page.getByRole("button", { name: "Ainda não" }).click();
		await page.screenshot({
			path: `${OUTPUT}/entregador-mensagem-longa.png`,
			fullPage: true,
		});
	});
	for (const [verify, folder] of [
		[verifyAdmin, "admin"],
		[verifyAdminSettings, "admin-settings"],
	]) {
		const adminContext = await browser.newContext({
			locale: "pt-BR",
			reducedMotion: "reduce",
		});
		try {
			results.push(
				...(await verify({
					page: await adminContext.newPage(),
					origin: Origins.admin,
					output: `${OUTPUT}/${folder}`,
				})),
			);
		} finally {
			await adminContext.close();
		}
	}

	await check(
		"Estados vazios, opção de tentar novamente e dupla independente",
		async () => {
			for (const app of Object.keys(Origins)) {
				await visit(app, "?scenario=empty");
				await audit(`${app}-vazio`);
				await visit(app, "?scenario=error");
				await expect(
					page.getByRole("button", { name: /Tentar novamente/ }),
				).toBeVisible();
				await visit(app, "?participant=central");
				if (app !== "admin") {
					await expect(
						page.getByText("Rafael Oliveira", { exact: true }),
					).toHaveCount(0);
				}
			}
		},
	);
	assert.equal(errors.length, 0, errors.join("\n"));
} finally {
	await writeFile(
		`${OUTPUT}/report.json`,
		JSON.stringify({ at: new Date().toISOString(), results, errors }, null, 2),
	);
	await browser.close();
}
