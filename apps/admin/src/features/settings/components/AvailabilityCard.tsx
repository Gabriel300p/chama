import type { Participant, StoreAvailability } from "@chama/domain";
import { cn } from "@chama/ui/cn";
import { Button } from "@chama/ui/primitives";
import {
	CheckIcon,
	PauseCircleIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { EntityLink } from "../../../shared/components/EntityLink";

function AvailabilityCard({
	store,
	participant,
	manage,
}: {
	store: StoreAvailability;
	participant: Participant;
	manage: () => void;
}) {
	const Icon = store.paused ? PauseCircleIcon : CheckIcon;
	return (
		<li className="flex min-w-0 flex-col rounded-2xl border border-border/60 bg-secondary/20 p-4 sm:p-5">
			<div className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-3">
				<h3 className="themed:font-brand-heading themed:font-display flex min-w-0 items-center gap-2 text-sm font-semibold">
					<StorefrontIcon
						aria-hidden="true"
						className="size-4 shrink-0 text-muted-foreground"
					/>
					<EntityLink
						compact
						kind="stores"
						id={participant.id}
						name={participant.store}
						className="font-semibold"
					/>
				</h3>
				<span
					className={cn(
						"inline-flex min-h-8 shrink-0 items-center gap-1.5 text-xs font-medium",
						store.paused
							? "text-warning"
							: "rounded-full bg-admin-teal px-2.5 text-admin-cream",
					)}
				>
					<Icon aria-hidden="true" className="size-3.5" />
					{store.paused ? "Pausada" : "Disponível"}
				</span>
			</div>
			<dl className="mt-3 text-sm">
				<div>
					<dt className="text-xs text-muted-foreground">
						Entregador vinculado
					</dt>
					<dd className="mt-1">
						<EntityLink
							compact
							kind="couriers"
							id={participant.courierId}
							name={participant.courier}
							className="font-normal text-muted-foreground hover:text-foreground"
						/>
					</dd>
				</div>
				{store.paused && (
					<div className="mt-3">
						<dt className="text-xs text-muted-foreground">Motivo da pausa</dt>
						<dd className="mt-1 whitespace-pre-wrap break-words leading-relaxed">
							{store.reason}
						</dd>
					</div>
				)}
			</dl>
			<div className="mt-auto pt-4">
				<div className="border-t border-border/50 pt-4">
					<Button
						variant="outline"
						className="min-h-12 w-full"
						aria-label={`${store.paused ? "Retomar" : "Pausar"} ${participant.store}`}
						onClick={manage}
					>
						{store.paused ? "Retomar solicitações" : "Pausar solicitações"}
					</Button>
				</div>
			</div>
		</li>
	);
}
export { AvailabilityCard };
