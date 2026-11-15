import { Link } from "@tanstack/react-router";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";

function ContactPattern() {
	return (
		<DocPage
			category="Patterns"
			title="Contact Request"
			description="Pedir retorno com contexto, sem consultar pedidos ou escolher um entregador em uma lista."
			sections={[
				{
					id: "fluxo",
					title: "Fluxo da solicitação",
					content: (
						<ol className="docs-steps">
							<li>
								<strong>Informar o contexto</strong>
								<p>
									A Loja preenche referência e mensagem; confere o telefone de
									retorno e pode alterá-lo.
								</p>
							</li>
							<li>
								<strong>Enviar ao destino predefinido</strong>
								<p>
									O participante da demonstração determina a dupla
									loja/entregador. O código do pedido não determina o
									destinatário.
								</p>
							</li>
							<li>
								<strong>Registrar no mock local</strong>
								<p>
									O formulário aguarda a criação. Sucesso limpa os campos; falha
									preserva os dados para correção ou nova tentativa.
								</p>
							</li>
							<li>
								<strong>Retornar e confirmar a conversa</strong>
								<p>
									Na experiência do Entregador, abrir o discador não atende o
									contato. A confirmação explícita registra a conversa; Admin
									acompanha o estado.
								</p>
							</li>
						</ol>
					),
				},
				{
					id: "regras",
					title: "Rastreabilidade",
					content: (
						<>
							<div className="docs-table">
								<table>
									<thead>
										<tr>
											<th>Regra</th>
											<th>Evidência / limite atual</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<th>RN01</th>
											<td>
												Referência livre com validação local de preenchimento e
												tamanho. Nenhuma consulta externa.
											</td>
										</tr>
										<tr>
											<th>RN02</th>
											<td>
												Destino associado à loja, sem lista intermediária de
												entregadores.
											</td>
										</tr>
										<tr>
											<th>RN03</th>
											<td>
												Registro criado no mock da Loja. Compartilhamento entre
												apps ainda pendente.
											</td>
										</tr>
										<tr>
											<th>RN04 / P04</th>
											<td>
												Caixa interna e cenário de chegada simulada; não
												comprovam entrega de um envio da Loja ao outro app.
											</td>
										</tr>
										<tr>
											<th>RN07</th>
											<td>
												Telefone de retorno da loja é distinto do telefone do
												entregador.
											</td>
										</tr>
										<tr>
											<th>RN09</th>
											<td>
												Apps independentes para cada público; sem autenticação
												real.
											</td>
										</tr>
									</tbody>
								</table>
							</div>
							<p>
								<Link to="/rules" hash="source">
									Ler regras e decisões diretamente da fonte canônica →
								</Link>
							</p>
							<div className="docs-callout">
								<strong>Requisito ≠ integração concluída</strong>
								<p>
									O mesmo serviço mockado precisa compartilhar registros entre
									os três perfis. Os apps Nx atuais compartilham código, mas não
									a instância de dados. Este portal registra a lacuna e não a
									resolve.
								</p>
							</div>
						</>
					),
				},
				{
					id: "validacao",
					title: "Validação e recuperação",
					content: (
						<>
							<p>
								O schema atual exige referência de 1–40 caracteres, mensagem de
								5–500 e telefone com DDD de 10–11 dígitos. Nome é opcional, até
								60 caracteres. Espaços externos são removidos; “0” é referência
								válida.
							</p>
							<p>
								Referência repetida em contato pendente da mesma loja gera
								aviso, com opção consciente de reenvio. A comparação preserva
								caixa e zeros. Uma operação identificada evita recriar o
								registro na repetição da mesma tentativa.
							</p>
							<p>
								Durante o envio, o formulário bloqueia nova submissão. Erro não
								aparece como sucesso ou estado vazio. Esses comportamentos são
								locais à aplicação; recarregar restaura o cenário.
							</p>
						</>
					),
				},
				{
					id: "fontes",
					title: "Código e limites de avaliação",
					content: (
						<>
							<p>
								<a
									href={`${SOURCE}apps/loja/src/RequestForm/useRequestForm.ts`}
								>
									Formulário e submissão ↗
								</a>{" "}
								·{" "}
								<a href={`${SOURCE}packages/domain/src/schema.ts`}>
									Validações ↗
								</a>{" "}
								·{" "}
								<a href={`${SOURCE}packages/demo/src/service.ts`}>
									Serviço mockado ↗
								</a>
							</p>
							<p>
								RN05/RN06, configurações operacionais e a evolução dos filtros
								devem ser avaliadas no escopo do MVP. Esta Foundation não
								declara a entrega funcional completa nem substitui a
								demonstração humana da WeFit.
							</p>
						</>
					),
				},
			]}
		/>
	);
}
export { ContactPattern };
