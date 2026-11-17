import body from "../../../../../docs/architecture/central-refatoracao.md?raw";
import download from "../../../../../docs/architecture/central-refatoracao.md?url&no-inline";
import benchmark from "../../../../../docs/evidence/chama-central-review/benchmark.json?url&no-inline";
import { documentSections } from "../../shared/components/DocumentContent/sections";
import { DocPage } from "./DocPage/DocPage";

const sections = documentSections(body);
export function CentralEngineeringPage() {
	return (
		<DocPage
			category="Engenharia / Central do Produto"
			title="Clareza para continuar evoluindo."
			description="O que a Central procura resolver, como foi construída e o que mudou no código. Navegação previsível, dependências menores e exemplos reais de antes e depois."
			sections={[
				...sections,
				{
					id: "avaliacao-completa",
					title: "Levar a avaliação com você",
					content: (
						<p>
							<a href={benchmark} download="central-benchmark.json">
								Baixar cenários e medições · JSON
							</a>
							{" · "}
							<a href={download} download="central-avaliacao.md">
								Baixar avaliação completa e código antes/depois · Markdown
							</a>
						</p>
					),
				},
			]}
		/>
	);
}
