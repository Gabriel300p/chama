import { revisions } from "../../../shared/content/courier-evolution";
import type { courierMilestones } from "../../../shared/content/courier-milestones";
import { RevisionFigure } from "./RevisionFigure";

export function MilestoneRecord({
	milestone,
}: {
	milestone: (typeof courierMilestones)[number];
}) {
	const revision = revisions.find((item) => item.id === milestone.revisionId);
	if (!revision) return null;
	return (
		<div
			className={
				"evolution-milestone grid grid-cols-[260px_minmax(0,_1fr)] gap-[clamp(32px,_4.5vw,_64px)] items-center mt-8 max-1150:grid-cols-[220px_minmax(0,_1fr)] max-1150:gap-8 max-720:grid-cols-1 max-720:gap-7 max-720:mt-6 max-720:[&_>_.evolution-figure]:max-w-57.5 max-720:[&_>_.evolution-figure]:justify-self-center"
			}
		>
			<RevisionFigure revision={revision} />
			<div className={"evolution-copy min-w-0 max-w-[52ch] max-720:-order-1"}>
				<dl
					className={
						"evolution-reasoning m-0 [&_dt]:text-(--foreground) [&_dt]:text-size-label [&_dt]:font-[650] [&_dt]:mt-0 [&_dt]:mx-0 [&_dt]:mb-2.5 [&_dt:first-of-type]:text-(--muted-foreground) [&_dt:first-of-type]:text-size-caption [&_dt:first-of-type]:uppercase [&_dt:first-of-type]:tracking-[0.08em] [&_dd]:mt-0 [&_dd]:mx-0 [&_dd]:mb-7 [&_dd]:text-size-base [&_dd]:leading-[1.8] [&_dd:first-of-type]:text-size-xl [&_dd:first-of-type]:leading-[1.6] [&_dd:first-of-type]:tracking-[-0.01em] [&_dd:last-child]:mb-0 [&_dd:last-child]:text-(--muted-foreground) [&_dd:last-child]:text-size-body max-720:[&_dd:first-of-type]:text-size-lg max-720:[&_dd]:text-size-body max-720:[&_dd]:mb-6"
					}
				>
					<dt>Contexto</dt>
					<dd>{milestone.problem}</dd>
					<dt>A mudança</dt>
					<dd>{milestone.change}</dd>
					<dt>O critério</dt>
					<dd>{milestone.reason}</dd>
				</dl>
				{"quote" in milestone && (
					<blockquote
						className={
							'evolution-quote mt-7 mx-0 mb-0 pt-0 pr-0 pb-0 pl-5 border-l-2 [border-left-style:solid] border-l-(--primary) [&_p]:font-[family-name:"Chama_Display",_sans-serif] [&_p]:text-size-[21px] [&_p]:leading-normal [&_p]:mt-0 [&_p]:mx-0 [&_p]:mb-2 [&_cite]:text-(--muted-foreground) [&_cite]:text-size-xs [&_cite]:not-italic'
						}
					>
						<p>“{milestone.quote}”</p>
						<cite>Gabriel · retomada do carrossel</cite>
					</blockquote>
				)}
			</div>
		</div>
	);
}
