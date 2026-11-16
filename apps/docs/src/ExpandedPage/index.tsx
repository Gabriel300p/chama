import { Link, useLocation } from "@tanstack/react-router";
import { ArtifactLinks } from "../ArtifactLinks";
import { ExpandedExplanations } from "../content/diagram-explanations";
import { sheetsFor } from "../content/diagrams";
import { ExpandedDocuments } from "../content/expanded-documents";
import { DiagramExplorer } from "../DiagramExplorer";
import { DocPage } from "../DocPage";
import { DocumentContent } from "../DocumentContent";
import { SourceNote } from "../SourceNote";

function ExpandedPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const document = ExpandedDocuments[path];
	if (!document) return null;
	return (
		<DocPage
			key={path}
			wide
			category={document.category}
			title={document.title}
			description={document.description}
			sections={[
				{
					id: "diagramas",
					title: "Diagramas completos",
					content: (
						<DiagramExplorer
							key={path}
							id={document.id}
							title={document.title}
							sheets={sheetsFor(...document.sheets)}
							explanations={ExpandedExplanations}
						/>
					),
				},
				{
					id: "comportamento",
					title: "Contexto e orientações",
					content: <DocumentContent markdown={document.body} />,
				},
				{
					id: "relacoes",
					title: "Regras e relações",
					content: (
						<>
							<p>
								Referências: {document.rules.join(" · ")}.{" "}
								<Link to="/rules" hash="source">
									Consultar regras e decisões canônicas
								</Link>
								.
							</p>
							<ArtifactLinks codes={document.related} />
							<p>
								<Link to="/product/traceability">
									Critérios e verificações previstas
								</Link>{" "}
								·{" "}
								<Link to="/product/delivery">
									Entrega atual e evidências dos apps
								</Link>
							</p>
							<p>
								<Link to="/components/input">Input</Link> ·{" "}
								<Link to="/components/status">Status</Link> ·{" "}
								<Link to="/components/feedback">Feedback</Link>
							</p>
						</>
					),
				},
				{
					id: "fontes",
					title: "Fontes e materiais",
					content: (
						<>
							<p>
								<a href={document.resources.pdf} download>
									Baixar PDF de origem
								</a>{" "}
								·{" "}
								<a href={document.resources.zip} download>
									Baixar pacote com originais editáveis
								</a>
							</p>
							<SourceNote
								id={document.sourceId}
								label={document.title}
								revision={
									document.id === "Jornada"
										? "Marco 01 v0.4 / Marco 02 v0.5"
										: "Marco 02 v0.5"
								}
							/>
						</>
					),
				},
			]}
		/>
	);
}
export { ExpandedPage };
