import { Link } from "@tanstack/react-router";
import { InlineContent } from "../../shared/components/InlineContent";
import { SourceNote } from "../../shared/components/SourceNote";
import { CanonicalDecisions } from "../../shared/content/decisions";
import { DocPage } from "./DocPage/DocPage";

function DecisionsPage() {
	return (
		<DocPage
			category="Produto / Decisões"
			title="Escolhas com motivo e consequência"
			description="As decisões ligam o problema ao comportamento esperado. A adoção de uma escolha não comprova sua implementação ou validação com usuários."
			sections={[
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
								className={
									"docs-table max-w-full overflow-x-auto [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal"
								}
								aria-label="Situações e decisões"
								// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable data tables need keyboard access on narrow screens.
								tabIndex={0}
							>
								<table data-testid="canonical-decisions">
									<thead>
										<tr>
											<th>ID</th>
											<th>Decisão canônica</th>
											<th>Fundamento</th>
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
												<td>
													<InlineContent text={item.decision} />
												</td>
												<td>
													<InlineContent text={item.impact} />
												</td>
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
							className={
								"docs-table max-w-full overflow-x-auto [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal"
							}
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
								Entregador já tem PWA instalável publicado; instalação e uso em
								celulares físicos ainda precisam de evidência. O serviço em
								memória integra os três apps por HTTP e SSE.
							</p>
							<p>
								Espera de 15 minutos não é SLA validado. Jornadas não são
								pesquisa de campo. Pausa por loja e tempo de atenção já usam o
								serviço compartilhado; apoio ao Admin ainda depende de
								integração.
							</p>
							<p>
								O <Link to="/product/backlog">backlog e evoluções</Link> reúne
								perfis, orientação pelo Admin, chat com IA e temas. B11 revisado
								define retorno pelo Entregador e decisão final da Loja; a ficha
								registra a entrega. B09 preserva sua origem histórica. As demais
								oportunidades não prometem prazo.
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
