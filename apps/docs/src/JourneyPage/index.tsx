import { Link } from "@tanstack/react-router";
import { Flows } from "../content/flows";
import { Resources } from "../content/resources";
import { DocPage } from "../DocPage";
import { FlowExplorer } from "../FlowExplorer";
import { SourceNote } from "../SourceNote";

function JourneyPage() {
	return (
		<DocPage
			wide
			category="Produto / Jornada"
			title="Um contato, três perspectivas"
			description="A loja solicita, o entregador retorna e a operação acompanha. A confirmação da conversa conecta as três experiências."
			sections={[
				{
					id: "visao",
					title: "O ciclo do contato",
					content: (
						<>
							<p>
								Esta jornada descreve a proposta integrada do serviço. O caminho
								da solicitação e da conversa acontece com acompanhamento
								paralelo da operação. Hipóteses de uso não equivalem a pesquisa
								observada.
							</p>
							<span className="docs-chip">
								Proposta de serviço · para revisão
							</span>
						</>
					),
				},
				{
					id: "jornada",
					title: "Visão integrada explorável",
					content: <FlowExplorer flow={Flows.journey} />,
				},
				{
					id: "responsabilidades",
					title: "Responsabilidade em cada momento",
					content: (
						<section
							className="docs-table"
							aria-label="Responsabilidades por momento; role para consultar todas as colunas"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable data table needs keyboard access on narrow screens.
							tabIndex={0}
						>
							<table>
								<thead>
									<tr>
										<th>Momento</th>
										<th>Loja</th>
										<th>Entregador</th>
										<th>Operação</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th>Solicitar</th>
										<td>Descreve ocorrência e confere retorno.</td>
										<td>Recebe contexto no aviso simulado.</td>
										<td>Consulta o registro.</td>
									</tr>
									<tr>
										<th>Retornar</th>
										<td>Aguarda contato.</td>
										<td>Lê e abre discador; conversa fora do app.</td>
										<td>Acompanha pendência e espera.</td>
									</tr>
									<tr>
										<th>Apoiar, se necessário</th>
										<td>Vê operação avisada na proposta.</td>
										<td>Pede apoio uma vez.</td>
										<td>Pode registrar ciência, sem atender.</td>
									</tr>
									<tr>
										<th>Confirmar</th>
										<td>Acompanha a situação.</td>
										<td>Declara a conversa explicitamente.</td>
										<td>Consulta mudança e histórico.</td>
									</tr>
								</tbody>
							</table>
						</section>
					),
				},
				{
					id: "fronteira",
					title: "O que o sistema pode afirmar",
					content: (
						<>
							<p>
								O registro comprova criação, aviso simulado gerado e confirmação
								declarada. A conversa acontece fora do app. Não se infere
								ligação realizada, leitura, satisfação, ajuda prestada ou
								solução da entrega.
							</p>
							<div className="docs-callout">
								<strong>Integração ainda pendente na evolução Nx</strong>
								<p>{Flows.journey.implementation}</p>
							</div>
						</>
					),
				},
				{
					id: "aprofundar",
					title: "Explorar cada padrão",
					content: (
						<>
							<ol className="docs-reading-path">
								{Flows.journey.components.map((item, index) => (
									<li key={item.path}>
										<span>{String(index + 1).padStart(2, "0")}</span>
										<Link to={item.path}>{item.label} →</Link>
									</li>
								))}
							</ol>
							<p>
								<a href={Resources.V00.pdf} download>
									Baixar blueprint original · v0.5
								</a>{" "}
								·{" "}
								<a href={Resources.V00.zip} download>
									Baixar jornadas e originais editáveis
								</a>
							</p>
							<SourceNote
								id={Flows.journey.sourceId}
								label={Flows.journey.sourceLabel}
								revision={Flows.journey.revision}
							/>
						</>
					),
				},
			]}
		/>
	);
}
export { JourneyPage };
