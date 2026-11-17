import type { EvolutionRevision } from "../../../shared/content/courier-evolution";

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
		<figure
			className={
				"evolution-figure m-0 w-full min-w-0 [&_.evolution-capture_img]:block [&_.evolution-capture_img]:w-full [&_.evolution-capture_img]:h-full [&_.evolution-capture_img]:object-cover [&_.evolution-capture_img]:object-top"
			}
			data-archive={archive}
		>
			<a
				className={
					"evolution-capture block w-full aspect-[390_/_844] overflow-hidden rounded-[14px] bg-(--secondary) cursor-zoom-in focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-(--ring) focus-visible:outline-offset-5"
				}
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
