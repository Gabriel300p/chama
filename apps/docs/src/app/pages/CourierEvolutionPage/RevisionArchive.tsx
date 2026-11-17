import { useState } from "react";
import {
	archiveGroups,
	revisions,
} from "../../../shared/content/courier-evolution";
import { RevisionFigure } from "./RevisionFigure";

export function RevisionArchive() {
	const [open, setOpen] = useState(false);
	return (
		<details
			className={
				"evolution-archive border-t border-t-(--border) border-b [border-top-style:solid] [border-bottom-style:solid] border-b-(--border) mt-7 [&_summary]:py-5.5 [&_summary]:px-1 [&_summary]:cursor-pointer [&_summary]:min-h-12 [&_summary]:font-[650] [&_summary_span]:text-size-xs [&_summary_span]:font-[450] [&_summary_span]:text-(--muted-foreground) [&_summary_span]:ml-3"
			}
			onToggle={(event) => setOpen(event.currentTarget.open)}
		>
			<summary>
				Arquivo completo <span>{revisions.length} revisões</span>
			</summary>
			{open && (
				<div
					className={
						"evolution-archiveContents py-[12px_28px] [&_>_section]:my-10"
					}
				>
					<p>
						Capturas com dados de exemplo de cada etapa. As datas aparecem
						quando foram registradas.
					</p>
					{archiveGroups.map((group) => (
						<section key={group.id} aria-labelledby={`archive-${group.id}`}>
							<h3
								className="themed:font-brand-heading themed:font-display"
								id={`archive-${group.id}`}
							>
								{group.title}
							</h3>
							<ol
								className={
									"evolution-archiveGrid grid grid-cols-3 gap-[48px_32px] p-0 mt-7 mx-0 mb-0 list-none [&_.evolution-archiveEntry]:m-0 [&_.evolution-archiveEntry]:min-w-0 max-1150:grid-cols-2 max-720:gap-[36px_24px] max-600:grid-cols-1"
								}
							>
								{revisions
									.filter((revision) => revision.group === group.id)
									.map((revision) => (
										<li
											className={
												'evolution-archiveEntry [&_h4]:font-[family-name:"Chama_Display",_sans-serif] [&_h4]:text-size-lg [&_h4]:leading-normal [&_h4]:font-[550] [&_h4]:mt-0 [&_h4]:mx-0 [&_h4]:mb-5 [&_h4_>_span]:text-(--muted-foreground) [&_h4_>_span]:text-size-xs [&_h4_>_span]:mr-1 [&_.evolution-figure]:max-w-45 [&_.evolution-status]:inline-block [&_.evolution-status]:text-size-caption [&_.evolution-status]:leading-normal [&_.evolution-status]:text-(--foreground) [&_.evolution-status]:bg-(--secondary) [&_.evolution-status]:py-1 [&_.evolution-status]:px-2 [&_.evolution-status]:rounded-md [&_.evolution-status]:mt-0 [&_.evolution-status]:mx-0 [&_.evolution-status]:mb-4 [&_p]:text-size-label [&_p]:leading-[1.8] [&_p]:mt-4.5 [&_time]:block [&_time]:text-(--muted-foreground) [&_time]:text-size-caption [&_time]:my-2.5 [&_.evolution-demoLink]:inline-flex [&_.evolution-demoLink]:items-center [&_.evolution-demoLink]:gap-2 [&_.evolution-demoLink]:min-h-11 [&_.evolution-demoLink]:py-2.5 [&_.evolution-demoLink]:px-3 [&_.evolution-demoLink]:rounded-lg [&_.evolution-demoLink]:text-size-xs [&_.evolution-demoLink]:text-(--foreground) [&_.evolution-demoLink]:bg-(--secondary) [&_.evolution-demoLink]:no-underline'
											}
											key={revision.id}
											data-revision={revision.id}
										>
											<h4>
												<span>{String(revision.number).padStart(2, "0")}</span>{" "}
												{revision.title}
											</h4>
											{revision.status !== "historical" && (
												<p className={"evolution-status"}>
													{revision.statusLabel}
												</p>
											)}
											<RevisionFigure revision={revision} archive />
											<p>{revision.description}</p>
											{revision.date && (
												<time dateTime={revision.date}>16/11/2026</time>
											)}
											{revision.demoUrl && (
												<a
													className={"evolution-demoLink"}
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
					<p className={"docs-note text-size-sm text-(--muted-foreground)"}>
						Algumas revisões têm apenas captura; outras também preservam uma
						versão navegável.
					</p>
				</div>
			)}
		</details>
	);
}
