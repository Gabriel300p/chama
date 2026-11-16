import { Link } from "@tanstack/react-router";
import { DocPage } from "../DocPage";

function Overview() {
	return (
		<DocPage
			category="Chama / Product Case"
			title="Um pedido de retorno. Contexto para a conversa."
			description="Da ocorrência na loja à conversa com o entregador: um serviço para solicitar contato e acompanhar o atendimento."
			sections={[
				{
					id: "contexto",
					title: "Quando o contato fica disperso",
					content: (
						<>
							<p>
								No cenário do desafio, lojas parceiras da WeFind recorrem ao
								telefone pessoal dos entregadores. A troca perde histórico
								centralizado e expõe dados pessoais. Quem precisa retornar nem
								sempre encontra o contexto reunido.
							</p>
							<p>
								O Chama propõe uma solicitação com referência do pedido,
								mensagem e telefone da loja. O Entregador encontra o contexto
								para responder; a operação acompanha os registros e seus
								estados.
							</p>
							<p className="docs-note">
								Produto fictício para o teste de Engenheiro(a) de Produto da
								WeFit — Digital Service Design. Decisões e jornadas são
								hipóteses documentadas; não há resultado de pesquisa com
								usuários ou impacto medido.
							</p>
						</>
					),
				},
				{
					id: "proposta",
					title: "Um ciclo com responsabilidades claras",
					content: (
						<>
							<section className="case-cycle" aria-label="Ciclo principal">
								<span>
									<b>01</b> Loja solicita
								</span>
								<span>
									<b>02</b> Entregador retorna
								</span>
								<span>
									<b>03</b> Confirma conversa
								</span>
								<span>
									<b>04</b> Operação acompanha
								</span>
							</section>
							<p>
								O acompanhamento da operação começa com o registro e acontece em
								paralelo. O Admin não confirma atendimento em nome do
								Entregador.
							</p>
							<p>
								<Link to="/product/journey">
									Explorar a jornada e as responsabilidades →
								</Link>
							</p>
						</>
					),
				},
				{
					id: "decisoes",
					title: "O que torna a solução coerente",
					content: (
						<div className="case-decisions">
							<div>
								<h3>Referência livre</h3>
								<p>
									O código identifica o contexto. Não consultamos a existência
									de um pedido externo.
								</p>
							</div>
							<div>
								<h3>Solicitação direta</h3>
								<p>
									O destino é predefinido; a loja não passa por uma lista de
									entregadores.
								</p>
							</div>
							<div>
								<h3>Confirmação humana</h3>
								<p>
									Abrir o discador não significa atendimento. A conversa é
									declarada pelo Entregador.
								</p>
							</div>
						</div>
					),
				},
				{
					id: "percorrer",
					title: "Conheça o raciocínio e explore a solução",
					content: (
						<ol className="docs-reading-path">
							<li>
								<span>01</span>
								<div>
									<Link to="/product/overview">
										Entenda o problema e o escopo →
									</Link>
									<p>Públicos, tarefas e escolhas que orientam a proposta.</p>
								</div>
							</li>
							<li>
								<span>02</span>
								<div>
									<Link to="/product/journey">
										Percorra a jornada do contato →
									</Link>
									<p>
										Jornadas, blueprint e diagramas completos de fluxos, estados
										e arquitetura.
									</p>
								</div>
							</li>
							<li>
								<span>03</span>
								<div>
									<Link to="/patterns/contact-request">
										Aprofunde nos padrões de interação →
									</Link>
									<p>
										Do envio à confirmação, apoio, disponibilidade e consulta,
										com decisões e retornos visíveis.
									</p>
								</div>
							</li>
							<li>
								<span>04</span>
								<div>
									<Link to="/engineering/architecture">
										Conecte experiência e engenharia →
									</Link>
									<p>Responsabilidades, estados e sequência da confirmação.</p>
								</div>
							</li>
							<li>
								<span>05</span>
								<div>
									<Link to="/product/traceability">
										Confira critérios e relações →
									</Link>
									<p>
										Regras, artefatos e verificações previstas para o produto.
									</p>
								</div>
							</li>
							<li>
								<span>06</span>
								<div>
									<Link to="/product/delivery">
										Veja o que está construído →
									</Link>
									<p>Evidências e limites da implementação atual.</p>
								</div>
							</li>
						</ol>
					),
				},
				{
					id: "construcao",
					title: "Da proposta ao código",
					content: (
						<>
							<p>
								Componentes reais e tokens compartilhados sustentam o catálogo.
								A página de <Link to="/components/button">Button</Link>{" "}
								demonstra a implementação usada pelos apps;{" "}
								<Link to="/foundations">Fundamentos</Link> mostra valores
								computados do tema ativo. A marca aprovada e os temas
								reutilizáveis estão organizados em capítulos de consulta.
							</p>
							<div className="docs-callout">
								<strong>Entrega atual, com limites explícitos</strong>
								<p>
									Os três apps Nx usam uma API compartilhada em memória e SSE
									para atualização automática. Cenários explícitos continuam
									locais e isolados. Sem banco, autenticação de produção ou
									notificações externas.
								</p>
							</div>
							<p>
								O conteúdo do Notion foi adaptado para esta central, mantida com
								o código. Fontes e revisões ficam junto de cada assunto.{" "}
								<Link to="/product/decisions">Decisões</Link> e{" "}
								<Link to="/rules">regras canônicas</Link> permitem consultar o
								fundamento da solução.
							</p>
						</>
					),
				},
			]}
		/>
	);
}
export { Overview };
