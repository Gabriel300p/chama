import { Link } from "@tanstack/react-router";
import verificationDownload from "../../../../../docs/entrega-final/avaliacao.json?url&no-inline";
import review from "../../../../../docs/entrega-final/README.md?raw";
import reviewDownload from "../../../../../docs/entrega-final/README.md?url&no-inline";
import notifications from "../../../../../docs/product/notificacoes-entregador.md?raw";
import { DemoLinks } from "../../shared/components/DemoLinks";
import { DocumentContent } from "../../shared/components/DocumentContent/DocumentContent";
import { DocPage } from "./DocPage/DocPage";

function DeliveryPage() {
	return (
		<DocPage
			category="Produto / Entrega"
			title="Uma entrega para explorar."
			description="Os apps, a documentação e o processo criativo fazem parte da mesma base consolidada. Conheça o que está construído, confira as verificações e entenda seus limites."
			sections={[
				{
					id: "atual",
					title: "O que está construído",
					content: (
						<>
							<div className="grid gap-6 lg:grid-cols-3">
								{[
									{
										name: "Loja",
										text: "Solicitação com revisão, máscara do telefone, confirmação de duplicidade, acompanhamento, histórico e decisão de finalizar, dispensar ou reabrir com os prazos de B11.",
									},
									{
										name: "Entregador",
										text: "Contato em foco, navegação da fila, discador, deslize direto para informar retorno, avanço da fila, histórico, notificações no app, PWA e Web Push opcional.",
									},
									{
										name: "Admin",
										text: "Indicadores, consulta completa, três estados, origem do encerramento, reaberturas, filtros, paginação, CSV, diretórios, disponibilidade e tempo de atenção.",
									},
								].map((app) => (
									<div key={app.name} className="rounded-xl bg-card p-5">
										<h3 className="font-display text-lg font-medium">
											{app.name}
										</h3>
										<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
											{app.text}
										</p>
										{app.name === "Entregador" && (
											<p className="mt-4 text-sm">
												<Link to="/product/delivery" hash="notificacoes">
													Como funcionam as notificações e o Web Push
												</Link>
											</p>
										)}
									</div>
								))}
							</div>
							<div className="mt-6">
								<DemoLinks />
							</div>
							<p className="mt-6">
								A Central reúne regras, jornadas, diagramas, marca, componentes,
								fichas técnicas e o{" "}
								<Link to="/design/creative-process">processo criativo</Link>. Os
								endereços antigos permanecem compatíveis. A regra revisada está
								em{" "}
								<Link to="/product/backlog/registro-retorno-contestacao">
									Retorno e decisão da Loja · B11
								</Link>
								.
							</p>
						</>
					),
				},
				{
					id: "notificacoes",
					title: "Notificações e Web Push já implementados",
					content: <DocumentContent markdown={notifications} />,
				},
				{
					id: "avaliacao",
					title: "Avaliação da versão consolidada",
					content: (
						<>
							<DocumentContent markdown={review} />
							<p>
								<a href={verificationDownload} download>
									Baixar resumo dos checks · JSON
								</a>
							</p>
							<p>
								<a href={reviewDownload} download>
									Baixar o registro da entrega e da avaliação · Markdown
								</a>
							</p>
						</>
					),
				},
				{
					id: "limites",
					title: "O que a demonstração não comprova",
					content: (
						<>
							<p>
								Participantes fictícios e uma operação compartilhada em memória.
								Não há autenticação de produção, banco durável ou fila de envio
								offline. Não informe dados pessoais reais.
							</p>
							<p>
								Web Push real é uma evolução opcional e depende de configuração,
								dispositivo e permissão. Os testes de navegador não certificam o
								ciclo físico completo de entrega em Android/iPhone.
							</p>
							<p>
								Verificações técnicas e inspeção visual não são pesquisa com
								usuários nem medição de impacto operacional.{" "}
								<Link to="/product/backlog">
									As próximas hipóteses permanecem no backlog.
								</Link>
							</p>
						</>
					),
				},
			]}
		/>
	);
}
export { DeliveryPage };
