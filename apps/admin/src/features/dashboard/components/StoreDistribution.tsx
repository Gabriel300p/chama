import type { Contact } from "@chama/domain";
import { StorefrontIcon } from "@phosphor-icons/react";
import { panel, sectionHeading } from "../../../shared/components/styles";

function StoreDistribution({ contacts }: { contacts: Contact[] }) {
	const stores = Array.from(new Set(contacts.map((contact) => contact.storeId)))
		.map((id) => ({
			id,
			name: contacts.find((contact) => contact.storeId === id)?.store ?? id,
			count: contacts.filter((contact) => contact.storeId === id).length,
		}))
		.sort((a, b) => b.count - a.count);
	return (
		<section className={panel}>
			<div className="flex items-start justify-between gap-4">
				<div>
					<h2 className={sectionHeading}>Contatos por loja</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						Participação no período
					</p>
				</div>
				<StorefrontIcon className="size-5 shrink-0 text-muted-foreground" />
			</div>
			{stores.length ? (
				<ul className="mt-8 space-y-7">
					{stores.map((store, index) => (
						<li key={store.id}>
							<div className="mb-3 flex items-center justify-between gap-3 text-sm">
								<span>{store.name}</span>
								<strong className="font-semibold tabular-nums">
									{store.count}
								</strong>
							</div>
							<div>
								<meter
									min={0}
									max={contacts.length}
									value={store.count}
									aria-label={`${store.name}: solicitações`}
									className="sr-only"
								/>
								<div
									aria-hidden="true"
									className="h-1.5 overflow-hidden rounded-full bg-secondary"
								>
									<div
										className={`h-full rounded-full ${index === 0 ? "bg-primary" : "bg-[var(--chama-ui-info)]"}`}
										style={{
											width: `${(store.count / contacts.length) * 100}%`,
										}}
									/>
								</div>
							</div>
							<p className="mt-2 text-[11px] text-muted-foreground">
								{Math.round((store.count / contacts.length) * 100)}% das
								solicitações
							</p>
						</li>
					))}
				</ul>
			) : (
				<p className="py-12 text-sm text-muted-foreground">
					Ainda não há contatos neste período.
				</p>
			)}
			<p className="mt-8 text-xs leading-relaxed text-muted-foreground">
				Cada solicitação é direcionada ao entregador vinculado à loja.
			</p>
		</section>
	);
}
export { StoreDistribution };
