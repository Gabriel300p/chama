import { useLocation } from "@tanstack/react-router";
import {
	TechnicalDocuments,
	technicalSections,
} from "../content/technical-documents";
import { DocPage } from "../DocPage";
import { DocumentContent } from "../DocumentContent";
import { ArchitectureMap } from "./ArchitectureMap";
import { TechnicalArchive } from "./TechnicalArchive";
import { TechnicalContext } from "./TechnicalContext";
import { TechnicalSources } from "./TechnicalSources";
import { TechnologyInventory } from "./TechnologyInventory";

function TechnicalPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const document = TechnicalDocuments[path];
	const hash = useLocation({ select: (location) => location.hash });
	if (!document) return null;
	return (
		<DocPage
			category="Engenharia / Fichas técnicas"
			title={document.title}
			description={document.description}
			sections={[
				{
					id: "identificacao",
					title: "Versão e escopo",
					content: <TechnicalContext />,
				},
				...technicalSections(document.markdown).map((section) => ({
					id: section.id,
					title: section.title,
					content: (
						<>
							<DocumentContent markdown={section.markdown} />
							{section.id === "mapa-da-execucao" ? <ArchitectureMap /> : null}
							{section.id === "inventario-por-responsabilidade" ? (
								<TechnologyInventory />
							) : null}
						</>
					),
				})),
				{
					id: "fontes",
					title: "Fontes e revisões",
					content: <TechnicalSources kind={document.kind} />,
				},
				...(document.kind === "architecture"
					? [
							{
								id: "diagramas",
								title: "Arquivo histórico",
								content: (
									<TechnicalArchive
										key={hash}
										initiallyOpen={/^diagram-A0[123]$/.test(hash)}
									/>
								),
							},
						]
					: []),
				{
					id: "template",
					title: "Template e conteúdo para reutilizar",
					content: (
						<>
							<p>
								As três fichas usam o mesmo padrão editorial: propósito, estado,
								ambiente, revisão, explicação, evidências e limites. O download
								reúne o conteúdo editorial e, na ficha de tecnologias, o
								inventário gerado a partir das fontes versionadas.
							</p>
							<ul>
								<li>
									<a href={document.template} download>
										Baixar template padrão · Markdown
									</a>
								</li>
								<li>
									<a href={document.download} download>
										Baixar conteúdo desta ficha · Markdown
									</a>
								</li>
							</ul>
						</>
					),
				},
			]}
		/>
	);
}
export { TechnicalPage };
