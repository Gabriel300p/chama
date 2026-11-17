import architecture from "../../../../../docs/architecture/public-demo.md?raw";
import architectureDownload from "../../../../../docs/architecture/public-demo.md?url&no-inline";
import ai from "../../../../../docs/engineering/ai.md?raw";
import aiDownload from "../../../../../docs/engineering/ai.md?url&no-inline";
import technologies from "../../../../../docs/engineering/technologies.md?raw";
import technologiesDownload from "../../../../../docs/engineering/technologies-complete.generated.md?url&no-inline";
import aiTemplate from "../../../../../docs/templates/ficha-ia.md?url&no-inline";
import architectureTemplate from "../../../../../docs/templates/ficha-tecnica.md?url&no-inline";
import technologiesTemplate from "../../../../../docs/templates/ficha-tecnologias.md?url&no-inline";
import {
	type DocumentSection,
	splitSections,
} from "../components/DocumentContent/split-sections";

interface TechnicalDocument {
	kind: "architecture" | "technologies" | "ai";
	title: string;
	description: string;
	markdown: string;
	sections: DocumentSection[];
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
		sections: splitSections(architecture),
		download: architectureDownload,
		template: architectureTemplate,
	},
	"/engineering/technologies": {
		kind: "technologies",
		title: "Ficha de tecnologias",
		description:
			"O papel de cada tecnologia, as versões verificadas e os limites das escolhas que sustentam o Chama.",
		markdown: technologies,
		sections: splitSections(technologies),
		download: technologiesDownload,
		template: technologiesTemplate,
	},
	"/engineering/process": {
		kind: "ai",
		title: "Ficha de inteligência artificial",
		description:
			"Onde a IA participou, como houve decisão e revisão humana e o que existe — ou ainda é proposta — dentro do produto.",
		markdown: ai,
		sections: splitSections(ai),
		download: aiDownload,
		template: aiTemplate,
	},
};

export { TechnicalDocuments };
export { splitSections as technicalSections } from "../components/DocumentContent/split-sections";
