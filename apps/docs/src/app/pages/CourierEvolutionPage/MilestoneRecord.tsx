import { revisions } from "../../../content/courier-evolution";
import type { courierMilestones } from "../../../content/courier-milestones";
import { RevisionFigure } from "./RevisionFigure";
import styles from "./styles.module.css";

export function MilestoneRecord({
	milestone,
}: {
	milestone: (typeof courierMilestones)[number];
}) {
	const revision = revisions.find((item) => item.id === milestone.revisionId);
	if (!revision) return null;
	return (
		<div className={styles.milestone}>
			<RevisionFigure revision={revision} />
			<div className={styles.copy}>
				<dl className={styles.reasoning}>
					<dt>Contexto</dt>
					<dd>{milestone.problem}</dd>
					<dt>A mudança</dt>
					<dd>{milestone.change}</dd>
					<dt>O critério</dt>
					<dd>{milestone.reason}</dd>
				</dl>
				{"quote" in milestone && (
					<blockquote className={styles.quote}>
						<p>“{milestone.quote}”</p>
						<cite>Gabriel · retomada do carrossel</cite>
					</blockquote>
				)}
			</div>
		</div>
	);
}
