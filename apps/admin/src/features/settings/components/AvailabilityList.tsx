import { useContactRuntime } from "@chama/data";
import { type AdminOperationSettings, Participants } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import {
	PauseCircleIcon,
	PlayCircleIcon,
	StorefrontIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { panel, sectionHeading } from "../../../shared/components/styles";
import { AvailabilityDialog } from "./AvailabilityDialog";

function AvailabilityList({ settings }: { settings: AdminOperationSettings }) {
	const { service } = useContactRuntime();
	const [selected, setSelected] = useState<string | null>(null);
	const [saved, setSaved] = useState(false);
	const store = settings.stores.find((item) => item.storeId === selected);
	const pair = Participants.find((item) => item.id === selected);
	return (
		<section className={panel} aria-labelledby="availability-heading">
			<h2 id="availability-heading" className={sectionHeading}>
				Disponibilidade das lojas
			</h2>
			<p className="mt-2 text-sm text-muted-foreground">
				Acompanhe a disponibilidade simulada de cada loja. Uma pausa não altera
				os contatos anteriores.
			</p>
			<ul className="mt-6 divide-y divide-border/50">
				{settings.stores.map((item) => {
					const participant = Participants.find(
						(candidate) => candidate.id === item.storeId,
					);
					if (!participant) return null;
					const Icon = item.paused ? PauseCircleIcon : PlayCircleIcon;
					return (
						<li
							key={item.storeId}
							className="flex flex-wrap items-center gap-4 py-5 first:pt-0 last:pb-0"
						>
							<span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary">
								<StorefrontIcon className="size-5 text-muted-foreground" />
							</span>
							<div className="min-w-0 flex-1 basis-48">
								<h3 className="text-sm font-semibold">{participant.store}</h3>
								<p className="mt-1 text-xs text-muted-foreground">
									{participant.courier}
								</p>
								<p
									className={`mt-3 flex items-center gap-2 text-xs ${item.paused ? "text-[var(--status-pending)]" : "text-[var(--status-attended)]"}`}
								>
									<Icon className="size-4 shrink-0" />
									{item.paused ? "Pausada" : "Disponível"}
								</p>
								{item.paused && (
									<p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
										<span className="font-medium text-foreground">
											Motivo:{" "}
										</span>
										{item.reason}
									</p>
								)}
							</div>
							<Button
								variant="outline"
								className="min-h-12"
								aria-label={`${item.paused ? "Retomar" : "Pausar"} ${participant.store}`}
								onClick={() => {
									setSaved(false);
									setSelected(item.storeId);
								}}
							>
								{item.paused ? "Retomar solicitações" : "Pausar solicitações"}
							</Button>
						</li>
					);
				})}
			</ul>
			{saved && (
				<output className="mt-5 text-sm text-[var(--status-attended)]">
					{service.subscribe
						? "Disponibilidade atualizada na sua demonstração."
						: "Disponibilidade atualizada neste Admin."}
				</output>
			)}
			{store && pair && (
				<AvailabilityDialog
					key={store.storeId}
					store={store}
					pair={pair}
					saved={() => setSaved(true)}
					close={() => {
						setSelected(null);
					}}
				/>
			)}
		</section>
	);
}
export { AvailabilityList };
