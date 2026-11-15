import { Link } from "@tanstack/react-router";
import { Resources } from "../content/resources";
import type { FlowDefinition } from "../content/types";
import { DocPage } from "../DocPage";
import { FlowExplorer } from "../FlowExplorer";
import { SOURCE } from "../navigation";
import { SourceNote } from "../SourceNote";

function PatternPage({ flow }: { flow: FlowDefinition }) {
	const resources = Resources[flow.id as keyof typeof Resources];
	return (
		<DocPage
			wide
			category={`Padrões / ${flow.id}`}
			title={flow.title}
			description={flow.purpose}
			sections={[
				{
					id: "uso",
					title: "Propósito e limites",
					content: (
						<>
							<span className="docs-chip">{flow.status}</span>
							<dl className="docs-facts">
								<div>
									<dt>Entrada</dt>
									<dd>{flow.entry}</dd>
								</div>
								<div>
									<dt>Resultado</dt>
									<dd>{flow.result}</dd>
								</div>
							</dl>
							<p>
								Este padrão detalha uma parte da{" "}
								<Link to="/product/journey">jornada integrada do contato</Link>.
								As regras do teste e as decisões adotadas permanecem no{" "}
								<Link to="/rules">documento canônico</Link>.
							</p>
						</>
					),
				},
				{
					id: "fluxo",
					title: "Fluxo explorável",
					content: <FlowExplorer flow={flow} />,
				},
				{
					id: "implementacao",
					title: "Situação da implementação",
					content: (
						<>
							<div className="docs-callout">
								<strong>Implementação Nx · recorte atual</strong>
								<p>{flow.implementation}</p>
							</div>
							<p>
								A especificação inclui comportamentos futuros. Uma etapa
								desenhada não comprova execução no produto. Consulte a{" "}
								<Link to="/product/delivery">
									entrega atual e suas evidências
								</Link>
								.
							</p>
						</>
					),
				},
				{
					id: "relacoes",
					title: "Componentes e decisões relacionados",
					content: (
						<>
							<ul>
								{flow.components.map((item) => (
									<li key={item.path}>
										<Link to={item.path}>{item.label}</Link>
									</li>
								))}
							</ul>
							<p>
								Button é demonstrado pela implementação real em{" "}
								<code>@chama/ui</code>. Outros controles e composições do
								produto podem existir sem página própria no catálogo.
							</p>
							<a
								href={`${SOURCE}apps/${flow.id === "F01" ? "loja" : flow.id === "F02" ? "entregador" : "admin"}/src`}
							>
								Consultar código do perfil ↗
							</a>
						</>
					),
				},
				{
					id: "fontes",
					title: "Fontes e materiais completos",
					content: (
						<>
							<p>
								<a href={resources.pdf} download>
									Baixar PDF original · {flow.revision}
								</a>{" "}
								·{" "}
								<a href={resources.zip} download>
									Baixar originais editáveis por assunto
								</a>
							</p>
							<p className="docs-note">
								Os pacotes incluem materiais relacionados e preservam a revisão
								de origem. Diagramas e matrizes completos continuam disponíveis
								sem ampliar o recorte desta central.
							</p>
							<SourceNote
								id={flow.sourceId}
								label={flow.sourceLabel}
								revision={flow.revision}
							/>
						</>
					),
				},
			]}
		/>
	);
}
export { PatternPage };
