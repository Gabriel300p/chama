import { Link } from "@tanstack/react-router";
import migrationNote from "../../../../docs/entrega-chama/portal-notion.md?url";
import themeReport from "../../../../docs/evidence/chama-docs-animated-theme/report.json?url";
import productSmoke from "../../../../docs/evidence/chama-foundation-v01/product-smoke.json?url";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";

function DeliveryPage() {
	return (
		<DocPage
			category="Produto / Entrega"
			title="O que está construído hoje"
			description="A implementação atual, suas evidências e o que ainda precisa acontecer para demonstrar o serviço completo."
			sections={[
				{
					id: "atual",
					title: "Três experiências Nx",
					content: (
						<section
							className="docs-table"
							aria-label="Implementação observada e limites"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable data tables need keyboard access on narrow screens.
							tabIndex={0}
						>
							<table>
								<thead>
									<tr>
										<th>Experiência</th>
										<th>Implementação observada</th>
										<th>Limite</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th>Loja</th>
										<td>
											Formulário, validação, duplicidade, envio ao mock
											compartilhado e acompanhamento.
										</td>
										<td>Pausa e contato habitual persistido ainda ausentes.</td>
									</tr>
									<tr>
										<th>Entregador</th>
										<td>
											Destaque, lista inferior, discador e confirmação
											explícita.
										</td>
										<td>
											Dados compartilhados em memória; sem apoio integrado ou
											instalação PWA.
										</td>
									</tr>
									<tr>
										<th>Admin</th>
										<td>
											Indicadores derivados, filtros combinados, detalhe e
											atividade.
										</td>
										<td>
											Fixtures locais; ciência, pausa e configurações
											operacionais ainda pendentes.
										</td>
									</tr>
									<tr>
										<th>Documentação</th>
										<td>
											Case, diagramas exploráveis, catálogo real e claro/escuro
											com preferência.
										</td>
										<td>
											Conteúdo de produto preserva as revisões das fontes; não
											conclui o MVP.
										</td>
									</tr>
								</tbody>
							</table>
						</section>
					),
				},
				{
					id: "integracao",
					title: "O mesmo registro atravessa os três apps",
					content: (
						<>
							<div className="docs-callout">
								<strong>RN03 · serviço compartilhado por HTTP e SSE</strong>
								<p>
									A loja cria o registro no servidor em memória. O entregador e
									o admin recebem o aviso por SSE e consultam os mesmos dados.
									Confirmar a conversa atualiza histórico e métricas nos três
									apps.
								</p>
							</div>
							<p>
								O piloto em <code>src</code> mantém um serviço em memória
								compartilhado entre rotas na mesma aba. Esse funcionamento é
								histórico e não comprova a integração das três aplicações
								atuais.
							</p>
							<p>
								Recarregar preserva os registros da sessão compartilhada;
								reiniciar o serviço restaura exemplos. Não há backend
								operacional, autenticação de produção, notificações externas,
								mapas ou rastreamento.
							</p>
						</>
					),
				},
				{
					id: "evidencias",
					title: "Verificações e seus limites",
					content: (
						<>
							<p>
								Os registros técnicos identificam revisão, comandos e cenário. A
								Foundation v0.1 passou em typecheck, lint, build e testes
								pertinentes. O smoke de produto foi concluído em execuções
								segmentadas após interrupções do navegador, preservadas no
								relatório.
							</p>
							<ul>
								<li>
									<a href={productSmoke}>
										Relatório do smoke de produto · Foundation v0.1
									</a>
								</li>
								<li>
									<a href={themeReport}>
										Relatório do tema e acessibilidade do portal
									</a>
								</li>
								<li>
									<a href={migrationNote} download>
										Validação desta migração e capturas
									</a>
								</li>
								<li>
									<a href={`${SOURCE}docs/evidence/chama-ui-review/index.html`}>
										Revisão visual anterior dos três apps
									</a>
								</li>
							</ul>
							<p>
								Teste automatizado, inspeção visual e apresentação humana são
								evidências diferentes. Ainda não houve demonstração comprovada
								ao avaliador ou estudo com usuários.
							</p>
						</>
					),
				},
				{
					id: "proximo",
					title: "Próximo resultado a demonstrar",
					content: (
						<>
							<p>
								Concluir e verificar o mesmo contato atravessando os três
								públicos: criação na Loja, contexto no Entregador, conversa
								confirmada e acompanhamento no Admin. Revisar os comportamentos
								propostos antes de ampliar o MVP.
							</p>
							<p>
								A biblioteca e a documentação evoluem com os componentes
								utilizados. A central permanece no repositório; o Notion
								preserva a origem e o histórico desta etapa.
							</p>
							<Link to="/product/journey">Voltar à jornada do serviço →</Link>
						</>
					),
				},
			]}
		/>
	);
}
export { DeliveryPage };
