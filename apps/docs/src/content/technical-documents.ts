import architecture from "../../../../docs/architecture/public-demo.md?raw";
import architectureDownload from "../../../../docs/architecture/public-demo.md?url&no-inline";
import ai from "../../../../docs/engineering/ai.md?raw";
import aiDownload from "../../../../docs/engineering/ai.md?url&no-inline";
import technologies from "../../../../docs/engineering/technologies.md?raw";
import technologiesDownload from "../../../../docs/engineering/technologies-complete.generated.md?url&no-inline";
import aiTemplate from "../../../../docs/templates/ficha-ia.md?url&no-inline";
import architectureTemplate from "../../../../docs/templates/ficha-tecnica.md?url&no-inline";
import technologiesTemplate from "../../../../docs/templates/ficha-tecnologias.md?url&no-inline";

interface TechnicalDocument {
	kind: "architecture" | "technologies" | "ai";
	title: string;
	description: string;
	markdown: string;
	download: string;
	template: string;
}
const TechnicalDocuments: Record<string, TechnicalDocument> = {
	"/engineering/architecture": {
		kind: "architecture",
		title: "Arquitetura da API e dos apps",
		description:
			"Como um contato atravessa as camadas, chega às três experiências e permanece coerente na demonstração pública.",
		markdown: architecture,
		download: architectureDownload,
		template: architectureTemplate,
	},
	"/engineering/technologies": {
		kind: "technologies",
		title: "Ficha de tecnologias",
		description:
			"O papel de cada tecnologia, as versões verificadas e os limites das escolhas que sustentam o Chama.",
		markdown: technologies,
		download: technologiesDownload,
		template: technologiesTemplate,
	},
	"/engineering/process": {
		kind: "ai",
		title: "Ficha de inteligência artificial",
		description:
			"Onde a IA participou, como houve decisão e revisão humana e o que existe — ou ainda é proposta — dentro do produto.",
		markdown: ai,
		download: aiDownload,
		template: aiTemplate,
	},
};

// The Markdown is the editable source; headings also define the chapter navigation.
function technicalSections(markdown: string) {
	return markdown
		.split(/^## /m)
		.slice(1)
		.map((section) => {
			const newline = section.indexOf("\n");
			const title = section.slice(0, newline).trim();
			const id = title
				.normalize("NFD")
				.replace(/[\u0300-\u036f]/g, "")
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/-$/, "");
			return { id, title, markdown: section.slice(newline + 1).trim() };
		});
}
export { TechnicalDocuments, technicalSections };
