import type { Participant } from "@chama/domain";
import {
	ArrowRightIcon,
	BicycleIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { useId } from "react";

function ReviewParticipants({
	pair,
}: {
	pair: Pick<Participant, "store" | "courier">;
}) {
	const id = useId();
	return (
		<section
			aria-labelledby={id}
			className="rounded-2xl bg-secondary/70 p-4 sm:p-5"
		>
			<h3
				id={id}
				className="themed:font-brand-heading themed:font-display sr-only"
			>
				Sua loja e o entregador
			</h3>
			<div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
				<div className="flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left">
					<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--scene) text-(--scene-foreground)">
						<StorefrontIcon size={21} aria-hidden="true" />
					</span>
					<div className="min-w-0">
						<p className="text-xs text-muted-foreground">Sua loja</p>
						<p className="mt-0.5 wrap-anywhere text-sm font-semibold">
							{pair.store}
						</p>
					</div>
				</div>
				<ArrowRightIcon
					size={22}
					className="mt-2.5 self-start text-muted-foreground sm:mt-0 sm:self-center"
					aria-hidden="true"
				/>
				<div className="flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left">
					<span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-hover">
						<BicycleIcon size={22} aria-hidden="true" />
					</span>
					<div className="min-w-0">
						<p className="text-xs text-muted-foreground">Entregador</p>
						<p className="mt-0.5 wrap-anywhere text-sm font-semibold">
							{pair.courier}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
export { ReviewParticipants };
