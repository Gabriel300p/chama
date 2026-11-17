import { expect, it } from "vitest";
import { splitSections } from "./split-sections";

it("does not turn literal code headings into navigation", () => {
	const sections = splitSections(
		"# Página\n## Versão e escopo\nTexto.\n```md\n## Cabeçalho literal\n```\n## Evidências\nFim.",
	);
	expect(sections.map((section) => section.id)).toEqual([
		"versao-e-escopo",
		"evidencias",
	]);
	expect(sections[0].markdown).toContain("## Cabeçalho literal");
});
it("keeps unique anchors and disambiguates repeated headings including existing suffixes", () => {
	expect(
		splitSections(
			"## Exemplo\nUm.\n## Exemplo 2\nDois.\n## Exemplo\nTrês.",
		).map((section) => section.id),
	).toEqual(["exemplo", "exemplo-2", "exemplo-3"]);
	expect(splitSections("## Sem quebra final")[0]).toEqual({
		id: "sem-quebra-final",
		title: "Sem quebra final",
		markdown: "",
	});
});
