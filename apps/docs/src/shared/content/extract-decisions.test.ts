import { expect, it } from "vitest";
import rules from "../../../../../regras.md?raw";
import { CanonicalDecisions } from "./decisions";
import { extractDecisions } from "./extract-decisions";

it("loads all four adopted decisions from the current canonical document", () => {
	expect(CanonicalDecisions.map((item) => item.id)).toEqual([
		"P01",
		"P02",
		"P03",
		"P04",
	]);
	expect(CanonicalDecisions[0].decision).toContain("Contato realizado");
	for (const item of CanonicalDecisions) {
		expect(item.decision.trim()).not.toBe("");
		expect(item.impact.trim()).not.toBe("");
	}
});

it("rejects a removed decision instead of silently publishing an empty or partial table", () => {
	expect(() =>
		extractDecisions(
			rules
				.split("\n")
				.filter((line) => !line.includes("**P03 ·"))
				.join("\n"),
		),
	).toThrow(/P03/);
	expect(() => extractDecisions("# A fonte mudou de formato")).toThrow(/P01/);
});

it("rejects duplicate and incomplete canonical rows", () => {
	const row = rules.split("\n").find((line) => line.startsWith("| **P02 ·"));
	expect(row).toBeDefined();
	expect(() => extractDecisions(`${rules}\n${row}`)).toThrow(/P02/);
	expect(() =>
		extractDecisions(
			rules.replace(row ?? "", "| **P02 · Filtros** | | Fundamento |"),
		),
	).toThrow(/P02/);
});
