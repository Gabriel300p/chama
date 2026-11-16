import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { verifyRequesterPolish } from "./requester-polish-browser.mjs";

async function verifyRequester({ page, origin, output }) {
	const results = [];
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await mkdir(output, { recursive: true });
	const visit = async (query = "") => {
		await page.bringToFront();
		const target = new URL(`${origin}/${query}`);
		if (!target.searchParams.has("scenario"))
			target.searchParams.set("scenario", "normal");
		await page.goto(target.toString());
		await expect(page.locator(".loading-state:visible")).toHaveCount(0);
	};
	const audit = async (name) => {
		const result = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
			.analyze();
		await writeFile(
			`${output}/axe-${name}.json`,
			JSON.stringify(result.violations, null, 2),
		);
		assert.equal(
			result.violations.length,
			0,
			result.violations
				.map(
					(v) =>
						`${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
				)
				.join("\n"),
		);
	};
	const run = async (name, callback) => {
		try {
			await callback();
			results.push({ name, passed: true });
			console.log(`PASS ${name}`);
		} catch (error) {
			results.push({ name, passed: false, error: error.message });
			await page
				.screenshot({ path: `${output}/failure.png`, fullPage: true })
				.catch(() => {});
			throw error;
		}
	};
	const pending = () =>
		page.getByRole("list", { name: "Solicitações pendentes" });
	const fillRequest = async (reference) => {
		await page.getByLabel("Referência do pedido").fill(reference);
		await page
			.getByLabel("O que precisa combinar?")
			.fill("Combinar a entrada lateral com a portaria.");
	};
	const send = () =>
		page.getByRole("button", { name: "Pedir retorno", exact: true }).click();
	const success = (reference) =>
		expect(
			page
				.locator('[data-slot="toast"]')
				.filter({ hasText: `Pedido ${reference}.` }),
		).toBeVisible();
	try {
		await run(
			"Solicitante: composição, campos sem borda e acessibilidade",
			async () => {
				for (const width of [1440, 1024, 390]) {
					await page.setViewportSize({ width, height: 1000 });
					await visit();
					await expect(pending().getByRole("button")).toHaveCount(2);
					await expect(pending().getByRole("button").first()).toContainText(
						"Pedido 1043",
					);
					await expect(
						page.getByText("Um novo chama", { exact: true }),
					).toHaveCount(0);
					assert(
						(
							await page
								.locator("input:visible,textarea:visible")
								.evaluateAll((nodes) =>
									nodes.map((n) => getComputedStyle(n).borderTopWidth),
								)
						).every((value) => value === "0px"),
					);
					assert(
						await page.evaluate(
							() => document.documentElement.scrollWidth <= innerWidth,
						),
					);
					await page.evaluate(() => document.fonts.ready);
					await page.screenshot({
						path: `${output}/requester-${width}.png`,
						fullPage: true,
					});
					await audit(`requester-${width}`);
				}
			},
		);
		await run(
			"Solicitante: vazio, validação, contato mantido e todas as pendências",
			async () => {
				await page.setViewportSize({ width: 1440, height: 1000 });
				await visit("?scenario=empty");
				await expect(page.getByTestId("request-journey")).toBeVisible();
				await page.screenshot({
					path: `${output}/empty-1440.png`,
					fullPage: true,
				});
				await audit("empty");
				await send();
				await expect(page.getByLabel("Referência do pedido")).toBeFocused();
				await fillRequest("0");
				await page
					.getByRole("button", { name: "Alterar", exact: true })
					.click();
				await page.getByLabel("Seu nome (opcional)").fill("Ana");
				await page.getByLabel("Telefone com DDD").fill("1");
				await page
					.getByRole("button", { name: "Concluir edição", exact: true })
					.click();
				await expect(page.getByLabel("Telefone com DDD")).toBeFocused();
				await page.getByLabel("Telefone com DDD").fill("21999990000");
				await page
					.getByRole("button", { name: "Concluir edição", exact: true })
					.click();
				await send();
				await success("0");
				await expect(page.getByLabel("Referência do pedido")).toHaveValue("");
				await expect(page.getByTestId("request-journey")).toHaveCount(0);
				await expect(
					page.getByText("(21) 99999-0000", { exact: true }),
				).toBeVisible();
				await expect(page.getByLabel("Referência do pedido")).toBeFocused();
				for (const reference of ["NEW-1", "NEW-2", "NEW-3", "NEW-4"]) {
					await fillRequest(reference);
					await send();
					await success(reference);
				}
				await expect(pending().getByRole("button")).toHaveCount(5);
				await expect(pending().getByRole("button").first()).toContainText(
					"Pedido NEW-4",
				);
				await expect(pending().getByRole("button").last()).toContainText(
					"Pedido 0",
				);
				await page
					.getByRole("button", { name: "Alterar", exact: true })
					.click();
				await expect(page.getByLabel("Seu nome (opcional)")).toHaveValue("Ana");
				await expect(page.getByLabel("Telefone com DDD")).toHaveValue(
					"(21) 99999-0000",
				);
				await page
					.getByRole("button", { name: "Concluir edição", exact: true })
					.click();
				await page.screenshot({
					path: `${output}/all-pending.png`,
					fullPage: true,
				});
				await expect(
					page.getByText("Informe a referência do pedido.", { exact: true }),
				).toHaveCount(0);
			},
		);
		await run(
			"Solicitante: duplicidade, consulta sem perder texto e reenvio explícito",
			async () => {
				await fillRequest("NEW-4");
				await send();
				await expect(
					page.getByRole("dialog", {
						name: "Já existe uma solicitação pendente",
					}),
				).toBeVisible();
				await audit("duplicate");
				await page
					.getByRole("button", { name: "Consultar contato", exact: true })
					.click();
				await expect(
					page.getByRole("dialog", { name: "Pedido NEW-4", exact: true }),
				).toBeVisible();
				await audit("details");
				await page.screenshot({ path: `${output}/details.png` });
				await page.keyboard.press("Escape");
				await expect(page.getByLabel("Referência do pedido")).toHaveValue(
					"NEW-4",
				);
				await expect(page.getByLabel("O que precisa combinar?")).toHaveValue(
					"Combinar a entrada lateral com a portaria.",
				);
				await send();
				await page
					.getByRole("button", { name: "Enviar novamente", exact: true })
					.click();
				await success("NEW-4");
				await expect(pending().getByRole("button")).toHaveCount(6);
			},
		);
		await run(
			"Solicitante: rascunho no histórico, busca e isolamento por loja",
			async () => {
				await fillRequest("RASCUNHO");
				await page
					.getByRole("link", { name: "Meus contatos", exact: true })
					.click();
				await expect(
					page
						.getByRole("table", { name: "Histórico de contatos" })
						.getByRole("button", { name: /^Ver pedido / }),
				).toHaveCount(6);
				await page.getByLabel("Buscar pedido ou mensagem").fill("NEW-4");
				await expect(
					page
						.getByRole("table", { name: "Histórico de contatos" })
						.getByRole("button", { name: /^Ver pedido / }),
				).toHaveCount(2);
				await audit("history");
				await page
					.getByRole("link", { name: "Pedir retorno", exact: true })
					.click();
				await expect(page.getByLabel("Referência do pedido")).toHaveValue(
					"RASCUNHO",
				);
				await page.evaluate(() => {
					const url = new URL(location.href);
					url.searchParams.set("participant", "central");
					history.pushState(null, "", url);
					dispatchEvent(new PopStateEvent("popstate"));
				});
				await expect(
					page.getByText("Luana Santos", { exact: true }),
				).toBeVisible();
				await expect(page.getByLabel("Referência do pedido")).toHaveValue("");
				await expect(
					page.getByText("(11) 90000-0002", { exact: true }),
				).toBeVisible();
				await page.evaluate(() => {
					const url = new URL(location.href);
					url.searchParams.set("participant", "esquina");
					history.pushState(null, "", url);
					dispatchEvent(new PopStateEvent("popstate"));
				});
				await expect(page.getByLabel("Referência do pedido")).toHaveValue(
					"RASCUNHO",
				);
				await expect(
					page.getByText("(21) 99999-0000", { exact: true }),
				).toBeVisible();
				await visit("?scenario=empty");
				await expect(page.getByLabel("Referência do pedido")).toHaveValue("");
				await expect(
					page.getByText("(11) 90000-0001", { exact: true }),
				).toBeVisible();
				await visit();
				await page
					.getByRole("link", { name: "Meus contatos", exact: true })
					.click();
				await expect(
					page
						.getByRole("table", { name: "Histórico de contatos" })
						.getByRole("button", { name: /^Ver pedido / }),
				).toHaveCount(10);
				await page
					.getByRole("button", { name: "Próxima página", exact: true })
					.click();
				await expect(page).toHaveURL(/page=2/);
			},
		);
		await run(
			"Solicitante: carregamento, erro recuperável e mensagem longa",
			async () => {
				await page.setViewportSize({ width: 390, height: 844 });
				await page.goto(`${origin}/?scenario=loading`);
				await expect(page.getByText("Carregando contatos…")).toBeVisible();
				await expect(pending().getByRole("button")).toHaveCount(2);
				await visit("?scenario=error");
				await fillRequest("MANTER");
				await send();
				await expect(
					page
						.getByRole("alert")
						.filter({ hasText: "Seus dados foram mantidos" }),
				).toBeVisible();
				await expect(page.getByLabel("Referência do pedido")).toHaveValue(
					"MANTER",
				);
				await audit("error");
				await visit("?scenario=long");
				await pending()
					.getByRole("button")
					.filter({ hasText: "Pedido 1042" })
					.click();
				assert.equal(
					(await page.locator(".detail-message").textContent()).length,
					500,
				);
				await audit("long-message");
				await page.keyboard.press("Escape");
				await expect(
					pending().getByRole("button").filter({ hasText: "Pedido 1042" }),
				).toBeFocused();
			},
		);
		results.push(
			...(await verifyRequesterPolish({
				page,
				origin,
				output: `${output}/polish`,
			})),
		);
		assert.equal(errors.length, 0, errors.join("\n"));
	} finally {
		await writeFile(
			`${output}/report.json`,
			JSON.stringify(
				{ at: new Date().toISOString(), origin, results, errors },
				null,
				2,
			),
		);
	}
	return results;
}

if (
	process.argv[1] &&
	import.meta.url === pathToFileURL(process.argv[1]).href
) {
	const browser = await chromium.launch({
		executablePath: process.env.CHAMA_CHROME ?? "/usr/bin/google-chrome",
		chromiumSandbox: true,
		downloadsPath: process.env.CHAMA_DOWNLOADS_DIR,
		args: process.env.CHAMA_TAILNET_IP
			? [
					`--host-resolver-rules=MAP pure-pandora.tail323ebb.ts.net ${process.env.CHAMA_TAILNET_IP}`,
				]
			: [],
	});
	const context = await browser.newContext({
		locale: "pt-BR",
		reducedMotion: "reduce",
	});
	try {
		await verifyRequester({
			page: await context.newPage(),
			origin:
				process.env.CHAMA_REQUESTER_ORIGIN ??
				`http://localhost:${4320 + Number(process.env.CHAMA_QA_PORT_OFFSET ?? 0)}`,
			output:
				process.env.CHAMA_QA_OUTPUT ??
				"output/playwright/requester-architecture",
		});
	} finally {
		await browser.close();
	}
}
export { verifyRequester };
