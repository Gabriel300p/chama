import { expect, it } from "vitest";
import { extractDocuments } from "../../../tools/search/index";

it("indexes editorial sections once and excludes raw sources, demos and navigation", () => {
	const records = extractDocuments(
		`<article><h1>Contato</h1><p>Uma visão breve.</p><nav>menu proibido</nav><section id="comportamento"><h2>Confirmar</h2><p>Uma conversa <strong>resolvida</strong>.</p><ul><li>Primeira condição</li></ul></section><section id="demo">cliente fictício</section><section id="source"><pre>relatório bruto</pre></section><div data-search-exclude>arquivo histórico</div></article>`,
		{ path: "/contact", label: "Contato", category: "Produto" },
	);
	expect(records).toHaveLength(2);
	expect(records[1]).toMatchObject({
		sectionId: "comportamento",
		sectionTitle: "Confirmar",
		text: "Uma conversa resolvida. Primeira condição",
	});
	const allText = records.map((record) => record.text).join(" ");
	for (const forbidden of [
		"menu proibido",
		"cliente fictício",
		"relatório bruto",
		"arquivo histórico",
	])
		expect(allText).not.toContain(forbidden);
	expect(allText.match(/Primeira condição/g)).toHaveLength(1);
});
