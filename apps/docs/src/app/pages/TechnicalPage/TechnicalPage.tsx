import { Link, useLocation } from "@tanstack/react-router";
import { DocumentContent } from "../../../shared/components/DocumentContent/DocumentContent";
import { NotFound } from "../../../shared/components/NotFound";
import { TechnicalDocuments } from "../../../shared/content/technical-documents";
import { DocPage } from "../DocPage/DocPage";
import { ArchitectureMap } from "./ArchitectureMap";
import { TechnicalArchive } from "./TechnicalArchive";
import { TechnicalContext } from "./TechnicalContext";
import { TechnicalSources } from "./TechnicalSources";
import { TechnologyInventory } from "./TechnologyInventory";

function TechnicalPage() {
	const path = useLocation({ select: (location) => location.pathname });
	const document = TechnicalDocuments[path];
	const hash = useLocation({ select: (location) => location.hash });
	if (!document) return <NotFound />;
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
				...document.sections.map((section) => ({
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
				...(document.kind === "ai"
					? [
							{
								id: "admin-qualidade",
								title: "Admin: decisão humana e refatoração focada",
								content: (
									<>
										<p>
											Gabriel rejeitou alternativas de dashboard, escolheu a
											direção visual e pediu preservar a edição local durante
											mudanças entre abas. A IA apoiou a inspeção do código, a
											refatoração e os testes. O fechamento registra intenção
											inferida, antes/depois e limites sem alegar pesquisa ou
											ganho de performance não medido.
										</p>
										<p>
											<Link to="/engineering/admin">
												Consultar o fechamento do Admin →
											</Link>
										</p>
									</>
								),
							},
						]
					: []),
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
