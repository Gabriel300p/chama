import { Link, useLocation } from "@tanstack/react-router";
import { ArtifactLinks } from "../../shared/components/ArtifactLinks";
import { ContactJourney } from "../../shared/components/ContactJourney";
import { DemoWalkthrough } from "../../shared/components/DemoWalkthrough";
import { DiagramExplorer } from "../../shared/components/DiagramExplorer/DiagramExplorer";
import { DocumentContent } from "../../shared/components/DocumentContent/DocumentContent";
import { NotFound } from "../../shared/components/NotFound";
import { SourceNote } from "../../shared/components/SourceNote";
import { ChapterSummaries } from "../../shared/content/chapter-summaries";
import { ExpandedExplanations } from "../../shared/content/diagram-explanations";
import { sheetsFor } from "../../shared/content/diagrams";
import { ExpandedDocuments } from "../../shared/content/expanded-documents";
import { ReadingSummaries } from "../../shared/content/reading-summaries";
import { DocPage } from "./DocPage/DocPage";

function ExpandedPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const document = ExpandedDocuments[path];
	const summary = ChapterSummaries[path];
	if (!document) return <NotFound />;
	return (
		<DocPage
			key={path}
			wide
			category={document.category}
			title={document.title}
			description={document.description}
			sections={[
				...(summary && !ReadingSummaries[path]
					? [
							{
								id: "essencial",
								title: "O essencial",
								content: (
									<div
										className={
											"chapter-summary bg-(--card) rounded-[10px] p-7 [&_p]:m-0 [&_ul]:mt-4 max-760:p-6"
										}
									>
										<p>{summary.message}</p>
										<ul>
											{summary.points.map((point) => (
												<li key={point}>{point}</li>
											))}
										</ul>
									</div>
								),
							},
						]
					: []),
				...(path === "/product/journey"
					? [
							{
								id: "experimentar",
								title: "Da Loja ao retorno confirmado",
								content: (
									<>
										<ContactJourney />
										<DemoWalkthrough />
									</>
								),
							},
						]
					: []),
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
					content: (
						<>
							<p className={"docs-note text-size-sm text-(--muted-foreground)"}>
								{document.id === "Arquitetura"
									? "Leitura da arquitetura atual. Os diagramas preservam a proposta de origem, identificada nas fontes."
									: "Especificação de experiência dos marcos de produto. Consulte a versão atual do produto para distinguir o comportamento previsto do já implementado."}
							</p>
							<DocumentContent markdown={document.body} />
						</>
					),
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
									Versão atual e evidências dos apps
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
