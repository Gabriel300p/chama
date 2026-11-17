import photo from "@chama/assets/brand/photos/loja-editorial-v21.webp";
import { Link } from "@tanstack/react-router";
import { SourceNote } from "../../shared/components/SourceNote";
import { DocPage } from "./DocPage/DocPage";

function ProductPage() {
	return (
		<DocPage
			category="Produto"
			title="Contexto para quem precisa responder"
			description="Uma solicitação curta conecta a ocorrência da loja ao retorno do entregador e ao acompanhamento da operação."
			sections={[
				{
					id: "problema",
					title: "Problema e oportunidade",
					content: (
						<div
							data-problem-layout
							className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-7"
						>
							<figure data-portrait className="m-0 min-w-0">
								<img
									src={photo}
									width="1122"
									height="1402"
									alt="Lojista na entrada do comércio, em cena ilustrativa criada com IA"
									className="block h-auto w-full rounded-2xl"
								/>
								<figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
									Cena ilustrativa criada com IA. O contexto vem do briefing do
									desafio.
								</figcaption>
							</figure>
							<div className="min-w-0">
								<p>
									Na última etapa da entrega da WeFind, lojas parceiras entram
									em contato pelo telefone pessoal dos entregadores. O histórico
									fica disperso e dados pessoais se expõem. Uma mensagem isolada
									também perde referência, responsável e contexto.
								</p>
								<p>
									A hipótese do Chama é reunir o pedido de retorno em um
									registro compreensível: quem espera, o que precisa combinar e
									por qual número pode receber a ligação. O produto apoia o
									contato; a solução da entrega continua fora do aplicativo.
								</p>
							</div>
						</div>
					),
				},
				{
					id: "publicos",
					title: "Públicos e tarefas",
					content: (
						<section
							className={
								"docs-table max-w-full overflow-x-auto [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal"
							}
							aria-label="Públicos e tarefas"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable data tables need keyboard access on narrow screens.
							tabIndex={0}
						>
							<table>
								<thead>
									<tr>
										<th>Público</th>
										<th>Tarefa principal</th>
										<th>Contexto necessário</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th>Loja / Solicitante</th>
										<td>Pedir retorno e acompanhar.</td>
										<td>
											Referência, mensagem, telefone de retorno e situação.
										</td>
									</tr>
									<tr>
										<th>Entregador</th>
										<td>
											Encontrar quem espera, retornar e confirmar conversa.
										</td>
										<td>
											Loja, referência, espera, mensagem e telefone da loja.
										</td>
									</tr>
									<tr>
										<th>Admin / Operação</th>
										<td>Localizar pendência e entender a sequência.</td>
										<td>Responsáveis, estado, eventos e maior espera.</td>
									</tr>
								</tbody>
							</table>
						</section>
					),
				},
				{
					id: "principios",
					title: "Decisões que orientam a solução",
					content: (
						<ol
							className={
								"docs-editorial-list [&_li]:border-l-(--border) [&_li]:mb-7 [&_p]:text-size-body [&_p]:text-(--muted-foreground) [&_p]:mt-2 [&_li]:pt-0 [&_li]:px-0 [&_li]:pb-6 [&_li]:border-l-0 [&_li]:border-b [&_li]:[border-left-style:solid] [&_li]:[border-bottom-style:solid] [&_li]:border-b-(--border)"
							}
						>
							<li>
								<strong>Referência sem consulta externa</strong>
								<p>
									O código ajuda a conversar sobre a entrega. Sua existência em
									outra base não condiciona o envio.
								</p>
							</li>
							<li>
								<strong>Destino já definido</strong>
								<p>
									A loja solicita diretamente ao entregador vinculado ao
									cenário. Não precisa escolher alguém em uma lista
									intermediária.
								</p>
							</li>
							<li>
								<strong>Atendimento declarado</strong>
								<p>
									Somente o Entregador confirma que conversou. Ler ou abrir o
									discador não oferece essa evidência.
								</p>
							</li>
							<li>
								<strong>Responsabilidades separadas</strong>
								<p>
									Três experiências próprias, com os mesmos significados e um
									registro compartilhado pelo serviço demonstrativo.
								</p>
							</li>
						</ol>
					),
				},
				{
					id: "escopo",
					title: "Compromisso e fronteiras",
					content: (
						<>
							<p>
								O ciclo prioritário é solicitar → disponibilizar contexto →
								retornar → confirmar → acompanhar. Apoio opcional e pausa por
								loja complementam a evolução especificada, sem substituir esse
								ciclo.
							</p>
							<p>
								Loja e Admin são experiências web desktop responsivas.
								Entregador é orientado ao celular e possui manifesto e
								instruções de instalação PWA publicados. A validação em
								aparelhos reais segue pendente.
							</p>
							<p>
								Não fazem parte deste recorte: mapa, rastreamento, catálogo de
								pedidos, chat, banco operacional, autenticação de produção ou
								cadastro avançado de participantes.
							</p>
							<p>
								O Web Push do Entregador foi incluído como extensão da
								demonstração. A entrega e a abertura dos avisos em aparelhos
								reais ainda estão em validação.
							</p>
							<p>
								<Link to="/product/delivery">
									Ver exatamente o que está implementado →
								</Link>
							</p>
						</>
					),
				},
				{
					id: "avaliacao",
					title: "Hipóteses a avaliar",
					content: (
						<>
							<ul>
								<li>
									Uma pessoa da loja consegue enviar sem orientação e explicar o
									resultado?
								</li>
								<li>
									O Entregador identifica quem espera sem perder a leitura
									quando chega outro contato?
								</li>
								<li>
									Os públicos distinguem tentativa de ligação, conversa e
									resolução da entrega?
								</li>
								<li>
									A operação encontra o contato e reconstitui os fatos
									registrados?
								</li>
							</ul>
							<p>
								Essas perguntas orientam avaliação futura. Ainda não houve
								entrevistas, medição de impacto ou avaliação com usuários reais.
								Atenção após 15 minutos é hipótese de demonstração, não SLA
								validado.
							</p>
							<SourceNote
								id="419e735a39f681d1aa62c4aeb9bb32cb"
								label="Produto e escopo"
								revision="Entrega 02 · v0.3, com decisões posteriores dos marcos"
							/>
						</>
					),
				},
			]}
		/>
	);
}
export { ProductPage };
