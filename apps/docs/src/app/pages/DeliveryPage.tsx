import { ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import verificationDownload from "../../../../../docs/entrega-final/avaliacao.json?url&no-inline";
import review from "../../../../../docs/entrega-final/README.md?raw";
import reviewDownload from "../../../../../docs/entrega-final/README.md?url&no-inline";
import notifications from "../../../../../docs/product/notificacoes-entregador.md?raw";
import { DocumentContent } from "../../shared/components/DocumentContent/DocumentContent";
import { demoOrigin, ProductApps } from "../../shared/content/product-apps";
import { DocPage } from "./DocPage/DocPage";

const appDescriptions = {
	loja: "Solicitação com revisão, máscara do telefone, confirmação de duplicidade, acompanhamento, histórico e decisão de finalizar, dispensar ou reabrir com os prazos de B11.",
	entregador:
		"Contato em foco, navegação da fila, discador, deslize direto para informar retorno, avanço da fila, histórico, notificações no app, PWA e Web Push opcional.",
	admin:
		"Indicadores, consulta completa, três estados, origem do encerramento, reaberturas, filtros, paginação, CSV, diretórios, disponibilidade e tempo de atenção.",
};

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
								{ProductApps.map((app) => (
									<article
										key={app.key}
										aria-labelledby={`delivery-${app.key}-title`}
										className="rounded-xl bg-card p-5"
									>
										<div className="flex items-center justify-between gap-3">
											<h3
												id={`delivery-${app.key}-title`}
												className="font-display text-lg font-medium"
											>
												{app.name}
											</h3>
											<a
												href={demoOrigin(app)}
												target="_blank"
												rel="noreferrer"
												aria-label={`Abrir ${app.name} (abre em nova aba)`}
												className="grid size-11 shrink-0 place-items-center rounded-lg transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
											>
												<ArrowUpRight
													size={20}
													className="text-identity-orange"
													aria-hidden="true"
												/>
											</a>
										</div>
										<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
											{appDescriptions[app.key]}
										</p>
									</article>
								))}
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
