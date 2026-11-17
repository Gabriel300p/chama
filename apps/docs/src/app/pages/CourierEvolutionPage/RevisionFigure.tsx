import type { EvolutionRevision } from "../../../content/courier-evolution";
import styles from "./styles.module.css";

export function RevisionFigure({
	revision,
	priority = false,
	archive = false,
}: {
	revision: EvolutionRevision;
	priority?: boolean;
	archive?: boolean;
}) {
	return (
		<figure className={styles.figure} data-archive={archive}>
			<a
				className={styles.capture}
				href={revision.image}
				target="_blank"
				rel="noreferrer"
				aria-label={`Ampliar captura: ${revision.title} (nova aba)`}
			>
				<img
					src={revision.image}
					width={390}
					height={844}
					alt={`${revision.title} — captura da revisão ${revision.number} do Entregador`}
					loading={priority ? "eager" : "lazy"}
				/>
			</a>
		</figure>
	);
}
