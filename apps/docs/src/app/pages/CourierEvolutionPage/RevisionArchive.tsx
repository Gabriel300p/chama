import { useState } from "react";
import { archiveGroups, revisions } from "../../../content/courier-evolution";
import { RevisionFigure } from "./RevisionFigure";
import styles from "./styles.module.css";

export function RevisionArchive() {
	const [open, setOpen] = useState(false);
	return (
		<details
			className={styles.archive}
			onToggle={(event) => setOpen(event.currentTarget.open)}
		>
			<summary>
				Arquivo completo <span>{revisions.length} revisões</span>
			</summary>
			{open && (
				<div className={styles.archiveContents}>
					<p>
						Capturas com dados de exemplo de cada etapa. As datas aparecem
						quando foram registradas.
					</p>
					{archiveGroups.map((group) => (
						<section key={group.id} aria-labelledby={`archive-${group.id}`}>
							<h3 id={`archive-${group.id}`}>{group.title}</h3>
							<ol className={styles.archiveGrid}>
								{revisions
									.filter((revision) => revision.group === group.id)
									.map((revision) => (
										<li
											className={styles.archiveEntry}
											key={revision.id}
											data-revision={revision.id}
										>
											<h4>
												<span>{String(revision.number).padStart(2, "0")}</span>{" "}
												{revision.title}
											</h4>
											{revision.status !== "historical" && (
												<p className={styles.status}>{revision.statusLabel}</p>
											)}
											<RevisionFigure revision={revision} archive />
											<p>{revision.description}</p>
											{revision.date && (
												<time dateTime={revision.date}>16/11/2026</time>
											)}
											{revision.demoUrl && (
												<a
													className={styles.demoLink}
													href={revision.demoUrl}
													target="_blank"
													rel="noreferrer"
												>
													{revision.status === "current"
														? "Abrir versão em revisão"
														: "Abrir versão preservada"}{" "}
													↗<span className="sr-only"> (nova aba)</span>
												</a>
											)}
										</li>
									))}
							</ol>
						</section>
					))}
					<p className="docs-note">
						Algumas revisões têm apenas captura; outras também preservam uma
						versão navegável.
					</p>
				</div>
			)}
		</details>
	);
}
