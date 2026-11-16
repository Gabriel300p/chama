import { Link } from "@tanstack/react-router";
import { CanonicalDecisions } from "../content/decisions";
import { DocPage } from "../DocPage";
import { SourceNote } from "../SourceNote";

function DecisionsPage() {
	return (
		<DocPage
			category="Produto / Decisões"
			title="Escolhas com motivo e consequência"
			description="As decisões ligam o problema ao comportamento esperado. A adoção de uma escolha não comprova sua implementação ou validação com usuários."
			sections={[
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
					id: "escolhas",
					title: "Decisões que atravessam o ciclo",
					content: (
						<>
							<p>
								Os trechos abaixo são extraídos do{" "}
								<Link to="/rules">regras.md</Link> durante o build. A leitura
								integral preserva a evolução e as justificativas anteriores.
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
											<th>Decisão canônica</th>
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
					id: "abertas",
					title: "O que permanece aberto",
					content: (
						<>
							<p>
								Prazo e dinâmica da avaliação dependem de alinhamento com o
								recrutador (L07). A instalação PWA e a revisão humana dos novos
								fluxos continuam pendentes. O mock compartilhado integra os três
								apps por HTTP e SSE.
							</p>
							<p>
								Espera de 15 minutos não é SLA validado. Jornadas não são
								pesquisa de campo. Apoio e pausa pertencem à evolução
								especificada, ainda sem execução nos apps Nx.
							</p>
							<p>
								O kit de marca C foi finalizado em uma frente própria. Sua
								existência não aplica a identidade automaticamente ao produto.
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
