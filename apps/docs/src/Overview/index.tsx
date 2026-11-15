import { Link } from "@tanstack/react-router";
import { DocPage } from "../DocPage";

function Overview() {
	return (
		<DocPage
			category="Overview / Product Case"
			title="Um pedido de retorno. Contexto para a conversa."
			description="Chama organiza o contato entre lojas, entregadores e operação no cenário last-mile da WeFind."
			sections={[
				{
					id: "contexto",
					title: "O problema",
					content: (
						<>
							<p>
								No cenário do desafio, lojas parceiras ligam diretamente para o
								telefone pessoal dos entregadores. O contexto fica disperso, sem
								histórico centralizado e com exposição de dados pessoais.
							</p>
							<p>
								O Chama propõe registrar uma solicitação com a referência do
								pedido e o telefone de retorno da loja. O entregador recebe o
								contexto para responder; a operação acompanha o atendimento.
							</p>
							<p className="docs-note">
								Produto fictício desenvolvido para o teste de Engenheiro(a) de
								Produto da WeFit — Digital Service Design. As decisões são
								hipóteses de produto, sem validação externa com usuários.
							</p>
						</>
					),
				},
				{
					id: "pessoas",
					title: "Três perspectivas, um contato",
					content: (
						<div className="docs-table">
							<table>
								<thead>
									<tr>
										<th>Público</th>
										<th>Necessidade</th>
										<th>Experiência atual</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th>Solicitante / Loja</th>
										<td>Pedir retorno com contexto.</td>
										<td>Formulário e acompanhamento dos contatos.</td>
									</tr>
									<tr>
										<th>Entregador</th>
										<td>Entender o pedido e retornar à loja.</td>
										<td>
											Contato em destaque, discador e confirmação da conversa.
										</td>
									</tr>
									<tr>
										<th>Admin</th>
										<td>Acompanhar pendências e atendimento.</td>
										<td>Indicadores, filtros, contatos e atividade.</td>
									</tr>
								</tbody>
							</table>
						</div>
					),
				},
				{
					id: "estado",
					title: "O que existe hoje",
					content: (
						<>
							<p>
								Três aplicações React independentes no workspace Nx compartilham
								componentes, contratos e a implementação do mock. Cada
								aplicação, porém, instancia seus próprios dados em memória.
							</p>
							<div className="docs-callout">
								<strong>Integração entre perfis pendente</strong>
								<p>
									Um envio na Loja ainda não aparece no Entregador ou no Admin
									atuais. A RN03 exige o mesmo registro compartilhado: a versão
									Nx não conclui esse requisito.
								</p>
							</div>
							<p>
								O piloto anterior, preservado em <code>src</code>, possui o
								fluxo integrado entre rotas na mesma instância. Ele é histórico,
								não comprovação de integração dos apps atuais.
							</p>
							<p>
								Recarregar os apps Nx restaura os cenários fictícios. Não há
								autenticação, notificações externas, mapas, rastreamento,
								instalação PWA ou deploy nesta revisão.
							</p>
						</>
					),
				},
				{
					id: "decisoes",
					title: "Decisões e próximos passos",
					content: (
						<>
							<p>
								Referência livre, destino predefinido e confirmação explícita da
								conversa orientam o fluxo. Abrir o discador não significa
								atendimento. P01–P04 já têm decisões no repositório, com
								histórico de evolução.
							</p>
							<p>
								<Link to="/patterns/contact-request">
									Conhecer o pattern Contact Request →
								</Link>
							</p>
							<p>
								<Link to="/rules">Consultar regras e decisões canônicas →</Link>
							</p>
							<p>
								A Foundation v0.1 documenta o código existente. Identidade
								final, expansão do catálogo e novos patterns pertencem à v0.2.
								Prazo e dinâmica da avaliação continuam sujeitos ao alinhamento
								registrado em L07.
							</p>
						</>
					),
				},
			]}
		/>
	);
}
export { Overview };
