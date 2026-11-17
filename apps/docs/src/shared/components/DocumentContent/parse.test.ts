import { expect, it } from "vitest";
import { parseDocument } from "./parse";

it("keeps fenced code literal, including indentation, pipes and apparent headings", () => {
	const blocks = parseDocument(
		"## Exemplo\n```ts\n  const text = `a | b`;\n// # literal\n```\n\nTexto final.",
	);
	expect(blocks[1]).toMatchObject({
		kind: "code",
		language: "ts",
		lines: ["  const text = `a | b`;", "// # literal"],
	});
	expect(blocks[2]).toMatchObject({
		kind: "paragraph",
		lines: ["Texto final."],
	});
});
it("keeps existing tables and lists and accepts an unclosed final code fence", () => {
	const blocks = parseDocument(
		"- Um\n- Dois\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n```tsx\n<div />",
	);
	expect(blocks.map((b) => b.kind)).toEqual(["list", "table", "code"]);
	expect(blocks[2].lines).toEqual(["<div />"]);
});

it("distinguishes repeated blocks, list entries and table rows by source location", () => {
	const blocks = parseDocument(
		"Mesmo texto.\n\nMesmo texto.\n\n- Um\n- Um\n\n| Nome | Nome |\n| --- | --- |\n| Igual | Igual |\n| Igual | Igual |",
	);
	expect(new Set(blocks.map((block) => block.id)).size).toBe(blocks.length);
	const list = blocks.find((block) => block.kind === "list");
	expect(list?.items.map((item) => item.text)).toEqual(["Um", "Um"]);
	expect(new Set(list?.items.map((item) => item.id)).size).toBe(2);
	const table = blocks.find((block) => block.kind === "table");
	expect(table?.header.cells.map((cell) => cell.text)).toEqual([
		"Nome",
		"Nome",
	]);
	expect(new Set(table?.header.cells.map((cell) => cell.id)).size).toBe(2);
	expect(new Set(table?.rows.map((row) => row.id)).size).toBe(2);
});
