import { expect, it } from "vitest";
import { parseDocument } from "./parse";

it("keeps fenced code literal, including indentation, pipes and apparent headings", () => {
	const blocks = parseDocument(
		"## Exemplo\n```ts\n  const text = `a | b`;\n// # literal\n```\n\nTexto final.",
	);
	expect(blocks[1]).toEqual({
		kind: "code",
		language: "ts",
		lines: ["  const text = `a | b`;", "// # literal"],
	});
	expect(blocks[2]).toEqual({ kind: "paragraph", lines: ["Texto final."] });
});
it("keeps existing tables and lists and accepts an unclosed final code fence", () => {
	const blocks = parseDocument(
		"- Um\n- Dois\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n```tsx\n<div />",
	);
	expect(blocks.map((b) => b.kind)).toEqual(["list", "table", "code"]);
	expect(blocks[2].lines).toEqual(["<div />"]);
});
