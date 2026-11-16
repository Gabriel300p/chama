import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { expect } from "playwright/test";

// Parity is checked against the editable originals, not just renderer snapshots.
async function checkF01(page, audit, output) {
	execFileSync("python3", ["tools/docs/convert_f01.py", "--check"]);
	const { sheets } = JSON.parse(
		await readFile("apps/docs/src/content/f01.generated.json", "utf8"),
	);
	assert.deepEqual(
		sheets.map((s) => [s.nodes.length, s.edges.length]),
		[
			[7, 6],
			[12, 12],
			[9, 9],
		],
	);
	const root = page.locator(".f01-explorer");
	for (const sheet of sheets) {
		await root
			.locator(".f01-sheets button")
			.filter({ hasText: sheet.id })
			.click();
		const nodes = root.locator(".f01-node");
		await expect(nodes).toHaveCount(sheet.nodes.length);
		await expect(root.locator(".f01-lane")).toHaveCount(2);
		assert.deepEqual(
			await root.locator(".f01-edge").evaluateAll((edges) =>
				edges.map((e) => ({
					id: e.dataset.edge,
					source: e.dataset.source,
					target: e.dataset.target,
					label: e.querySelector("text")?.textContent ?? "",
				})),
			),
			sheet.edges.map((e) => ({
				id: e.id,
				source: e.source,
				target: e.target,
				label: e.label,
			})),
		);
		for (const node of sheet.nodes) {
			const element = root.locator(`[data-node="${node.id}"]`);
			await expect(element).toHaveAttribute("data-kind", node.kind);
			await expect(element).toHaveAttribute(
				"aria-label",
				node.label.replaceAll("\n", " "),
			);
			await element.focus();
			await page.keyboard.press("Enter");
			await expect(element).toHaveAttribute("aria-pressed", "true");
			await expect(root.locator(".f01-detail h3")).toHaveText(
				node.label.replaceAll("\n", " "),
			);
		}
		await audit(`${sheet.id}-complete`);
		await root
			.locator(".f01-canvas")
			.getByRole("button", { name: "100%", exact: true })
			.click();
		const viewport = root.locator(".f01-viewport");
		await expect(root.locator("output")).toHaveText("100%");
		await viewport.evaluate((el) => el.scrollTo({ left: 0, top: 0 }));
		await viewport.focus();
		await page.keyboard.press("ArrowRight");
		await expect
			.poll(() => viewport.evaluate((el) => el.scrollLeft))
			.toBeGreaterThan(0);
		await page.keyboard.press("+");
		await expect(root.locator("output")).toHaveText("120%");
		await page.keyboard.press("-");
		await expect(root.locator("output")).toHaveText("100%");
		// Drag a lane background (not text or a node); native scroll remains on touch.
		await viewport.evaluate((el) => {
			el.scrollLeft = 200;
			el.scrollTop = 0;
		});
		const rect = await viewport.boundingBox();
		await page.mouse.move(rect.x + 100, rect.y + 8);
		await page.mouse.down();
		await page.mouse.move(rect.x + 40, rect.y + 8, { steps: 5 });
		await page.mouse.up();
		assert.ok(
			await viewport.evaluate((el) => el.scrollLeft > 240),
			"Drag pans the canvas",
		);
		await viewport.focus();
		await page.keyboard.press("0");
		await expect.poll(() => viewport.evaluate((el) => el.scrollLeft)).toBe(0);
		await expect
			.poll(() =>
				viewport.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
			)
			.toBe(true);
		// The text is a real selectable SVG text node.
		assert.ok(
			await nodes
				.first()
				.locator("text")
				.evaluate((el) => {
					const selection = getSelection();
					const range = document.createRange();
					range.selectNodeContents(el);
					selection.removeAllRanges();
					selection.addRange(range);
					const selected = selection.toString();
					selection.removeAllRanges();
					return selected.length > 0;
				}),
		);
		console.log(
			`PASS ${sheet.id}: source parity, nodes, branches, keyboard, zoom, pan, fit, selectable text`,
		);
		await root.screenshot({ path: `${output}/${sheet.id}-complete.png` });
	}
	async function select(sheet, node) {
		await root.locator(".f01-sheets button").filter({ hasText: sheet }).click();
		await root.locator(`[data-node="${node}"]`).focus();
		await page.keyboard.press("Enter");
	}
	await select("F01.1", "f-validate");
	await root
		.getByRole("button", { name: /Abrir validação e duplicidade/ })
		.click();
	await expect(root.locator('[data-node="d-start"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await select("F01.1", "f-send");
	await root
		.getByRole("button", { name: /Abrir resultado e recuperação/ })
		.click();
	await expect(root.locator('[data-node="r-from"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await root.getByRole("button", { name: /Consultar origem em F01.2/ }).click();
	await expect(root.locator('[data-node="d-send"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await select("F01.2", "d-choice");
	await root.getByRole("button", { name: /Enviar novamente →/ }).click();
	await root
		.getByRole("button", { name: /Seguir para envio em F01.3/ })
		.click();
	await expect(root.locator('[data-node="r-from"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await select("F01.3", "r-retry");
	await root.getByRole("button", { name: /Retomar processamento/ }).click();
	await expect(root.locator('[data-node="r-process"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await select("F01.3", "r-complete");
	await root.getByRole("button", { name: /Voltar ao acompanhamento/ }).click();
	await expect(root.locator('[data-node="f-watch"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await select("F01.2", "d-back");
	await root
		.getByRole("button", { name: /Voltar ao formulário em F01.1/ })
		.click();
	await expect(root.locator('[data-node="f-fill"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await select("F01.2", "d-duplicate");
	const opener = root.getByRole("button", { name: "Ampliar diagrama" });
	await opener.click();
	const dialog = page.getByRole("dialog");
	await expect(dialog.locator(".f01-node")).toHaveCount(12);
	await dialog.locator('[data-node="d-choice"]').focus();
	await page.keyboard.press("Space");
	await expect(dialog.locator(".f01-detail h3")).toHaveText("Como continuar?");
	await audit("F01.2-expanded");
	await dialog.screenshot({ path: `${output}/F01.2-expanded.png` });
	await page.keyboard.press("Escape");
	await expect(dialog).toHaveCount(0);
	await expect(opener).toBeFocused();
	await expect(root.locator('[data-node="d-choice"]')).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await root.locator(".f01-text summary").click();
	await expect(root.locator("[data-text-node]")).toHaveCount(28);
	await expect(root.locator("[data-text-edge]")).toHaveCount(27);
	for (const sheet of sheets)
		for (const note of sheet.annotations)
			await expect(root.locator(".f01-text")).toContainText(note.body);
	await audit("F01-full-text");
	await root.locator(".f01-text summary").click();
	await select("F01.1", "f-start");
	await page.emulateMedia({ reducedMotion: "no-preference" });
	const shape = root.locator('.f01-node[data-node="f-start"] .f01-shape');
	const fill = () => shape.evaluate((el) => getComputedStyle(el).fill);
	const toggle = page.getByRole("switch", { name: "Tema escuro" });
	// Sample in the page: protocol latency can outlast the intermediate frame.
	const transition = await shape.evaluate(async (element) => {
		const before = getComputedStyle(element).fill;
		const button = document.querySelector(
			'[role="switch"][aria-label="Tema escuro"]',
		);
		if (!(button instanceof HTMLElement))
			throw new Error("Theme switch missing");
		button.click();
		const started = performance.now();
		const frames = [];
		while (performance.now() - started < 850) {
			await new Promise(requestAnimationFrame);
			frames.push(getComputedStyle(element).fill);
		}
		return { before, after: getComputedStyle(element).fill, frames };
	});
	const { before, after } = transition;
	await writeFile(
		`${output}/theme-transition.json`,
		JSON.stringify(transition, null, 2),
	);
	assert.notEqual(before, after);
	assert.ok(
		transition.frames.some((color) => color !== before && color !== after),
		"SVG colors have an intermediate frame",
	);
	await toggle.click();
	await page.waitForTimeout(800);
	assert.equal(await fill(), before);
	await page.emulateMedia({ reducedMotion: "reduce" });
	for (const width of [1440, 390]) {
		await page.setViewportSize({ width, height: 1000 });
		await audit(`F01-final-layout-${width}`);
		assert.ok(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		);
		await page.evaluate(() => scrollTo(0, 0));
		await page.screenshot({
			path: `${output}/F01-final-${width}.png`,
			fullPage: true,
		});
	}
	await page.setViewportSize({ width: 1440, height: 1000 });
	console.log(
		"PASS SVG theme transition/intermediate colors, restore, final desktop/mobile layout",
	);
}
export { checkF01 };
