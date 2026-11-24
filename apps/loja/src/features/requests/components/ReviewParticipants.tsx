import type { Participant } from "@chama/domain";
import { cn } from "@chama/ui";
import {
	ArrowRightIcon,
	BicycleIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { useId } from "react";

function ReviewParticipants({
	pair,
	compact = false,
}: {
	pair: Pick<Participant, "store" | "courier">;
	compact?: boolean;
}) {
	const id = useId();
	return (
		<section
			aria-labelledby={id}
			className={cn(
				"rounded-2xl bg-secondary/70",
				compact ? "p-3" : "p-4 sm:p-5",
			)}
		>
			<h3
				id={id}
				className="themed:font-brand-heading themed:font-display sr-only"
			>
				Sua loja e o entregador
			</h3>
			<div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
				<div
					className={cn(
						"flex min-w-0 items-center",
						compact
							? "flex-col gap-1.5 text-center @3xs:flex-row @3xs:gap-2 @3xs:text-left"
							: "flex-col gap-2 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left",
					)}
				>
					<span
						className={cn(
							"grid shrink-0 place-items-center rounded-xl bg-(--scene) text-(--scene-foreground)",
							compact ? "size-7" : "size-10",
						)}
					>
						<StorefrontIcon size={compact ? 16 : 21} aria-hidden="true" />
					</span>
					<div className="min-w-0">
						<p className="text-xs text-muted-foreground">Sua loja</p>
						<p className="mt-0.5 wrap-anywhere text-sm font-semibold">
							{pair.store}
						</p>
					</div>
				</div>
				<ArrowRightIcon
					size={compact ? 16 : 22}
					className={cn(
						"text-muted-foreground",
						!compact && "mt-2.5 self-start sm:mt-0 sm:self-center",
					)}
					aria-hidden="true"
				/>
				<div
					className={cn(
						"flex min-w-0 items-center",
						compact
							? "flex-col gap-1.5 text-center @3xs:flex-row @3xs:gap-2 @3xs:text-left"
							: "flex-col gap-2 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left",
					)}
				>
					<span
						className={cn(
							"grid shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-hover",
							compact ? "size-7" : "size-10",
						)}
					>
						<BicycleIcon size={compact ? 16 : 22} aria-hidden="true" />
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
