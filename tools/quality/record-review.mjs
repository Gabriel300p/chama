import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
const OUTPUT = "output/playwright/chama-ui-review";
const PORT_OFFSET = Number(process.env.CHAMA_QA_PORT_OFFSET ?? 100);
const browser = await chromium.launch({
	executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
	chromiumSandbox: true,
});
const errors = [];
const results = [];
await mkdir(`${OUTPUT}/videos`, { recursive: true });
async function record(app, port, size, run) {
	const context = await browser.newContext({
		viewport: size,
		locale: "pt-BR",
		reducedMotion: "no-preference",
		recordVideo: { dir: `${OUTPUT}/videos/raw`, size },
	});
	const page = await context.newPage();
	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto(`http://localhost:${port + PORT_OFFSET}`);
	await page.locator(".loading-state").waitFor({ state: "detached" });
	await page.waitForTimeout(1100);
	try {
		await run(page);
		await page.waitForTimeout(1200);
		results.push({ app, passed: true });
	} finally {
		await context.close();
		await page.video().saveAs(`${OUTPUT}/videos/${app}.webm`);
		await page.video().delete();
	}
}
try {
	await record("loja", 4320, { width: 1440, height: 1000 }, async (page) => {
		await page
			.getByLabel("Referência do pedido")
			.pressSequentially("1050", { delay: 140 });
		await page
			.getByLabel("O que precisa combinar?")
			.pressSequentially("O cliente está na entrada lateral. Pode me ligar?", {
				delay: 45,
			});
		await page.getByRole("button", { name: "Alterar", exact: true }).click();
		await page.waitForTimeout(800);
		await page.getByLabel("Seu nome (opcional)").fill("Marina");
		await page.getByRole("button", { name: "Concluir edição" }).click();
		await expect(
			page.getByRole("button", { name: "Alterar", exact: true }),
		).toBeFocused();
		await page.waitForTimeout(600);
		await page
			.getByRole("button", { name: "Pedir retorno", exact: true })
			.click();
		await expect(
			page.getByText("Pronto! Retorno solicitado para 1050."),
		).toBeVisible();
		await page.waitForTimeout(1500);
		await page
			.getByRole("link", { name: "Meus contatos", exact: true })
			.click();
		await page.waitForTimeout(1000);
		await page
			.locator(".history-list button")
			.filter({ hasText: "Pedido 1050" })
			.click();
		await expect(page.getByRole("dialog")).toBeVisible();
		await page.waitForTimeout(1200);
		await page.screenshot({ path: `${OUTPUT}/after/loja-detalhe.png` });
		await page.getByRole("button", { name: "Fechar", exact: true }).click();
	});
	await record(
		"entregador",
		4321,
		{ width: 390, height: 844 },
		async (page) => {
			const sheet = page.locator(".contact-sheet");
			assert.equal(
				await sheet.evaluate((el) => getComputedStyle(el).transitionDuration),
				"0.32s",
			);
			await page
				.getByRole("button", { name: "Expandir lista", exact: true })
				.click();
			await page.waitForTimeout(900);
			await page.screenshot({
				path: `OUTPUT/after/entregador-lista.png`.replace("OUTPUT", OUTPUT),
			});
			await page
				.locator(".sheet-row")
				.filter({ hasText: "Pedido 1043" })
				.click();
			await page.waitForTimeout(1100);
			await expect(
				page.getByRole("article", { name: "Contato do pedido 1043" }),
			).toBeVisible();
			await page.getByRole("button", { name: "Já falei com a loja" }).click();
			await page.waitForTimeout(1200);
			await page.screenshot({
				path: `${OUTPUT}/after/entregador-confirmacao.png`,
			});
			await page
				.getByRole("button", { name: "Sim, já falei", exact: true })
				.click();
			await expect(
				page.getByText("Conversa confirmada!", { exact: true }),
			).toBeVisible();
			await page.waitForTimeout(1000);
			await page.screenshot({
				path: `${OUTPUT}/after/entregador-confirmado.png`,
			});
			await page.getByRole("button", { name: "Próximo contato" }).click();
			await page.waitForTimeout(1000);
			const handle = await page.locator("[data-vaul-handle]").boundingBox();
			assert(handle);
			await page.mouse.move(
				handle.x + handle.width / 2,
				handle.y + handle.height / 2,
			);
			await page.mouse.down();
			await page.mouse.move(195, 120, { steps: 25 });
			await page.mouse.up();
			await page.waitForTimeout(800);
			await expect(sheet).toHaveAttribute("data-expanded", "true");
			await page
				.getByRole("button", { name: "Atendidos", exact: true })
				.click();
			await page.waitForTimeout(1000);
			await expect(page.locator(".sheet-row")).toHaveCount(20);
			await page.getByRole("button", { name: "Ver mais contatos" }).click();
			await expect(page.locator(".sheet-row")).toHaveCount(40);
			await page.emulateMedia({ reducedMotion: "reduce" });
			assert(
				Number.parseFloat(
					await sheet.evaluate((el) => getComputedStyle(el).transitionDuration),
				) <= 0.001,
			);
		},
	);
	await record("admin", 4322, { width: 1440, height: 1000 }, async (page) => {
		await page.getByRole("button", { name: "7 dias", exact: true }).click();
		await page.waitForTimeout(1200);
		await page.getByRole("button", { name: "30 dias", exact: true }).click();
		await page.waitForTimeout(1400);
		await page.getByRole("link", { name: "Contatos", exact: true }).click();
		await page.waitForTimeout(1000);
		await page
			.getByRole("combobox", { name: "Status", exact: true })
			.selectOption("pending");
		await page.waitForTimeout(900);
		await page
			.getByRole("button", { name: "Ver pedido 1042", exact: true })
			.click();
		await page.waitForTimeout(1200);
		await page.screenshot({ path: `${OUTPUT}/after/admin-detalhe.png` });
		await page.getByRole("button", { name: "Fechar", exact: true }).click();
		await page.getByRole("link", { name: "Atividade", exact: true }).click();
		await page.waitForTimeout(1000);
		const initial = await page.locator(".activity-list li").count();
		assert.equal(initial, 60);
		await page.getByRole("button", { name: "Ver mais atividades" }).click();
		await expect(page.locator(".activity-list li")).toHaveCount(120);
		await page.locator("#app-main-scroll").evaluate((el) => el.scrollTo(0, 0));
	});
	assert.deepEqual(errors, []);
} finally {
	await writeFile(
		`${OUTPUT}/videos/report.json`,
		JSON.stringify({ at: new Date().toISOString(), results, errors }, null, 2),
	);
	await browser.close();
}
