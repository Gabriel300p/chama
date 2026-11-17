import { Button } from "@chama/ui/button";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { currentRevision } from "../../../content/courier-evolution";
import { courierMilestones } from "../../../content/courier-milestones";
import { DocPage } from "../DocPage/DocPage";
import { MilestoneRecord } from "./MilestoneRecord";
import { RevisionArchive } from "./RevisionArchive";
import { RevisionFigure } from "./RevisionFigure";
import styles from "./styles.module.css";

export function CourierEvolutionPage() {
	return (
		<div className={styles.page}>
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
							<div className={styles.overview}>
								<RevisionFigure revision={currentRevision} priority />
								<div className={styles.overviewCopy}>
									<p className={styles.kicker}>
										Versão integrada · Validação física em andamento
									</p>
									<h3>Contato, contexto e ação.</h3>
									<p className={styles.intro}>
										Loja, mensagem e ações reunidas no contato em foco. Fila,
										avisos e histórico complementam a leitura, com horários de
										Brasília.
									</p>
									<div className={styles.actions}>
										{currentRevision.demoUrl && (
											<Button asChild className={styles.action}>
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
											className={styles.action}
										>
											<Link to="/engineering/entregador">Ver engenharia</Link>
										</Button>
									</div>
									<p className={styles.contextNote}>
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
								<div className={styles.related}>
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
