import { useContactRuntime } from "@chama/data";
import { type AdminOperationSettings, Participants } from "@chama/domain";
import { cn } from "@chama/ui/cn";
import { useToast } from "@chama/ui/composites";
import { useState } from "react";
import { AvailabilityCard } from "./AvailabilityCard";
import { AvailabilityDialog } from "./AvailabilityDialog";

function AvailabilityList({ settings }: { settings: AdminOperationSettings }) {
	const { service } = useContactRuntime();
	const { showToast } = useToast();
	const [selected, setSelected] = useState<string | null>(null);
	const stores = settings.stores.flatMap((store) => {
		const participant = Participants.find((pair) => pair.id === store.storeId);
		return participant ? [{ store, participant }] : [];
	});
	const selectedStore = stores.find((item) => item.store.storeId === selected);
	return (
		<section
			aria-labelledby="availability-heading"
			className="rounded-3xl bg-card p-5 shadow-admin-shell sm:p-6"
		>
			<h2
				id="availability-heading"
				className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold tracking-tight"
			>
				Disponibilidade das lojas
			</h2>
			<p className="mt-2 text-sm text-muted-foreground">
				{service.subscribe
					? "Uma pausa bloqueia novos pedidos da loja nesta demonstração."
					: "Disponibilidade simulada somente neste Admin."}{" "}
				Contatos anteriores permanecem disponíveis.
			</p>
			<ul
				className={cn(
					"mt-5 grid grid-cols-1 gap-3 border-t border-border/50 pt-5",
					stores.length >= 2 && "md:grid-cols-2",
					stores.length === 3 && "xl:grid-cols-3",
					stores.length >= 4 && "xl:grid-cols-4",
				)}
			>
				{stores.map(({ store, participant }) => (
					<AvailabilityCard
						key={store.storeId}
						store={store}
						participant={participant}
						manage={() => setSelected(store.storeId)}
					/>
				))}
			</ul>
			{selectedStore && (
				<AvailabilityDialog
					key={selectedStore.store.storeId}
					store={selectedStore.store}
					pair={selectedStore.participant}
					saved={() =>
						showToast({
							type: "success",
							title: selectedStore.store.paused
								? "Solicitações retomadas"
								: "Loja pausada",
							message: selectedStore.participant.store,
						})
					}
					close={() => setSelected(null)}
				/>
			)}
		</section>
	);
}
export { AvailabilityList };
