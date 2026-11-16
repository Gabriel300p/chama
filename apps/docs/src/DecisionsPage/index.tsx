import { Link } from "@tanstack/react-router";
import { CanonicalDecisions } from "../content/decisions";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";
import { SourceNote } from "../SourceNote";

function DecisionsPage() {
	return (
		<DocPage
			category="Produto / Decisões"
			title="Escolhas com motivo e consequência"
			description="As quatro perguntas do desafio, as escolhas vigentes e suas consequências. As hipóteses do produto ainda não foram validadas com usuários."
			sections={[
				{
					id: "escolhas",
					title: "Decisões vigentes da entrega",
					content: (
						<>
							<p>
								Os trechos abaixo são extraídos do{" "}
								<Link to="/rules">regras.md da raiz</Link> durante o build.
								Propostas e decisões substituídas permanecem no{" "}
								<a href={`${SOURCE}docs/product/historico-decisoes.md`}>
									histórico
								</a>
								, separado das regras atuais.
							</p>
							<section
								className="docs-table"
								aria-label="Situações e decisões"
								// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable data tables need keyboard access on narrow screens.
								tabIndex={0}
							>
								<table data-testid="canonical-decisions">
									<thead>
										<tr>
											<th>ID</th>
											<th>Decisão e motivo</th>
											<th>Consequência</th>
										</tr>
									</thead>
									<tbody>
										{CanonicalDecisions.map((item) => (
											<tr key={item.id}>
												<th>
													<Link to="/rules" hash="source">
														{item.id}
													</Link>
												</th>
												<td>{item.decision}</td>
												<td>{item.impact}</td>
											</tr>
										))}
									</tbody>
								</table>
							</section>
						</>
					),
				},
				{
					id: "convencoes",
					title: "Como interpretar cada situação",
					content: (
						<section
							className="docs-table"
							aria-label="Situações e decisões"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable data tables need keyboard access on narrow screens.
							tabIndex={0}
						>
							<table>
								<thead>
									<tr>
										<th>Situação</th>
										<th>Significado</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th>Proposta / para revisão</th>
										<td>
											Comportamento especificado que ainda requer revisão.
										</td>
									</tr>
									<tr>
										<th>Decisão adotada</th>
										<td>
											Escolha registrada com justificativa; pode ter
											implementação pendente.
										</td>
									</tr>
									<tr>
										<th>Implementação</th>
										<td>Comportamento existente no código atual.</td>
									</tr>
									<tr>
										<th>Verificação</th>
										<td>
											Evidência de uma revisão ou teste identificado; não
											implica benefício medido.
										</td>
									</tr>
								</tbody>
							</table>
						</section>
					),
				},
				{
					id: "abertas",
					title: "O que permanece aberto",
					content: (
						<>
							<p>
								Prazo e dinâmica da avaliação dependem de alinhamento com o
								recrutador (L07). A revisão com usuários permanece pendente. O
								Entregador tem PWA e Web Push real opcional publicados, como
								evolução fora do escopo original. O briefing exige notificações
								sempre simuladas; esse recorte usa o mock integrado do checkout,
								sem provedor externo. Instalação e permissão no Android foram
								relatadas por Gabriel; recebimento com tela bloqueada e
								validação no iPhone permanecem pendentes.
							</p>
							<p>
								Espera de 15 minutos não é SLA validado. Jornadas não são
								pesquisa de campo. Pausa por loja e tempo de atenção já usam o
								serviço compartilhado; apoio ao Admin ainda depende de
								integração.
							</p>
							<p>
								As perguntas para alinhamento sobre vínculo com o entregador,
								tempo de espera, correção de confirmação e canal fora do app
								estão no{" "}
								<Link to="/rules" hash="source">
									regras.md
								</Link>
								.
							</p>
							<p>
								O <Link to="/product/backlog">backlog e evoluções</Link> reúne
								perfis, orientação pelo Admin, confirmação bilateral, chat com
								IA e temas, além de ideias recuperadas. Esses registros não
								alteram as regras em funcionamento nem prometem prazo.
							</p>
						</>
					),
				},
				{
					id: "origem",
					title: "Histórico e manutenção",
					content: (
						<>
							<p>
								Para mudar uma decisão, registrar escolha anterior, nova
								orientação, motivo, responsável e artefatos afetados. Não
								alterar RN01–RN09 por interpretação editorial.
							</p>
							<SourceNote
								id="419e735a39f6817baca1ec823f128376"
								label="Decisões e backlog"
								revision="Entrega 02 · v0.3, com D33–D35 posteriores no Marco 02"
							/>
						</>
					),
				},
			]}
		/>
	);
}
export { DecisionsPage };
