import { Button } from "@chama/ui/button";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { currentRevision } from "../../../shared/content/courier-evolution";
import { courierMilestones } from "../../../shared/content/courier-milestones";
import { DocPage } from "../DocPage/DocPage";
import { MilestoneRecord } from "./MilestoneRecord";
import { RevisionArchive } from "./RevisionArchive";
import { RevisionFigure } from "./RevisionFigure";

export function CourierEvolutionPage() {
	return (
		<div
			className={
				"evolution-page [&_article_>_section[id]]:py-12 max-720:[&_article_>_section[id]]:py-8"
			}
		>
			<DocPage
				wide
				category="Design / Processos"
				title="Evolução do Entregador"
				description="O que testamos, o que mantivemos e por que voltamos a algumas escolhas. Sete etapas conectam as telas às decisões."
				sections={[
					{
						id: "panorama",
						title: "A versão atual",
						content: (
							<div
								className={
									'evolution-overview grid grid-cols-[260px_minmax(0,_1fr)] gap-[clamp(32px,_4.5vw,_64px)] items-center mt-8 [&_h3]:font-[family-name:"Chama_Display",_sans-serif] [&_h3]:text-size-[clamp(26px,_2.5vw,_34px)] [&_h3]:font-[550] [&_h3]:tracking-tight [&_h3]:leading-[1.2] [&_h3]:mt-3 [&_h3]:mx-0 [&_h3]:mb-5 [&_.evolution-intro]:text-size-[17px] [&_.evolution-intro]:leading-[1.8] [&_.evolution-intro]:m-0 [&_.evolution-contextNote]:text-size-xs [&_.evolution-contextNote]:leading-[1.8] [&_.evolution-contextNote]:text-(--muted-foreground) [&_.evolution-contextNote]:mt-5 [&_.evolution-contextNote]:mx-0 [&_.evolution-contextNote]:mb-0 [&_.evolution-contextNote]:max-w-[48ch] max-1150:grid-cols-[220px_minmax(0,_1fr)] max-1150:gap-8 max-720:grid-cols-1 max-720:gap-7 max-720:mt-6 max-720:[&_>_.evolution-figure]:max-w-57.5 max-720:[&_>_.evolution-figure]:justify-self-center'
								}
							>
								<RevisionFigure revision={currentRevision} priority />
								<div
									className={
										"evolution-overviewCopy min-w-0 max-w-[52ch] max-720:-order-1"
									}
								>
									<p
										className={
											"evolution-kicker text-(--muted-foreground) text-size-xs font-semibold leading-[1.6]"
										}
									>
										Versão integrada · Validação física em andamento
									</p>
									<h3 className="themed:font-brand-heading themed:font-display">
										Contato, contexto e ação.
									</h3>
									<p className={"evolution-intro"}>
										Loja, mensagem e ações reunidas no contato em foco. Fila,
										avisos e histórico complementam a leitura, com horários de
										Brasília.
									</p>
									<div
										className={
											'evolution-actions flex flex-wrap gap-3 mt-7 [&_.evolution-action]:min-h-12 [&_.evolution-action]:py-3 [&_.evolution-action]:px-4.5 [&_.evolution-action]:rounded-[10px] [&_.evolution-action]:no-underline [&_.evolution-action[data-variant="default"]]:text-(--primary-foreground) [&_.evolution-action[data-variant="secondary"]]:text-(--foreground) [&_.evolution-action:active]:transform-[translateY(1px)] max-720:gap-2.5 max-720:mt-6 max-720:[&_.evolution-action]:flex-[1_1_150px] motion-reduce:[&_.evolution-action:active]:transform-none'
										}
									>
										{currentRevision.demoUrl && (
											<Button asChild className={"evolution-action"}>
												<a
													href={currentRevision.demoUrl}
													target="_blank"
													rel="noreferrer"
												>
													Abrir app{" "}
													<ArrowUpRightIcon weight="bold" aria-hidden="true" />
													<span className="sr-only"> (nova aba)</span>
												</a>
											</Button>
										)}
										<Button
											asChild
											variant="secondary"
											className={"evolution-action"}
										>
											<Link to="/engineering/entregador">Ver engenharia</Link>
										</Button>
									</div>
									<p className={"evolution-contextNote"}>
										O app publicado mantém o fluxo conectado à Loja e ao Admin.
										Instalação e push nos aparelhos têm critérios próprios de
										validação.
									</p>
								</div>
							</div>
						),
					},
					...courierMilestones.map((milestone) => ({
						id: milestone.id,
						title: milestone.title,
						content: <MilestoneRecord milestone={milestone} />,
					})),
					{
						id: "arquivo",
						title: "Todas as explorações",
						content: (
							<>
								<p>
									Revisite as 27 revisões, das primeiras composições aos
									refinamentos do React.
								</p>
								<RevisionArchive />
								<div
									className={
										"evolution-related flex flex-wrap gap-[12px_24px] mt-8 text-size-sm [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-11"
									}
								>
									<Link to="/engineering/process">
										Construção com IA e fontes →
									</Link>
									<Link to="/product/delivery">Consultar a versão atual →</Link>
								</div>
							</>
						),
					},
				]}
			/>
		</div>
	);
}
