import { TIME_ZONE } from "@chama/domain";
import { CheckIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { EntityLink } from "../../../shared/components/EntityLink";
import { dateTime } from "../../../shared/format";
import type { selectActivity } from "../models/dashboard";
import { DashboardEmptyState } from "./DashboardEmptyState";

const eventTime = new Intl.DateTimeFormat("pt-BR", {
	timeZone: TIME_ZONE,
	day: "2-digit",
	month: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
});
function ActivityList({
	events,
	open,
}: {
	events: ReturnType<typeof selectActivity>;
	open: (id: string) => void;
}) {
	return (
		<section
			aria-labelledby="activity-heading"
			className="flex h-full min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-5 sm:p-6"
		>
			<h2
				id="activity-heading"
				className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold"
			>
				Atividade recente
			</h2>
			<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
				Última mudança de cada contato no período.
			</p>
			{events.length ? (
				<ol className="mt-4 divide-y divide-border/50">
					{events.map((event) => (
						<li key={event.contactId} className="flex items-center gap-3 py-4">
							<span
								aria-hidden="true"
								className={`flex size-8 shrink-0 items-center justify-center rounded-full ${event.kind === "confirmed" ? "bg-success/10 text-success" : "bg-secondary text-muted-foreground"}`}
							>
								{event.kind === "confirmed" ? (
									<CheckIcon className="size-4" />
								) : (
									<PaperPlaneTiltIcon className="size-4" />
								)}
							</span>
							<div className="min-w-0 flex-1">
								<div className="flex min-w-0 items-center justify-between gap-2">
									<button
										type="button"
										onClick={() => open(event.contactId)}
										aria-label={`Ver pedido ${event.reference}`}
										title={`Pedido ${event.reference}`}
										className="min-h-6 min-w-0 truncate rounded text-left text-xs font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
									>
										Pedido {event.reference}
									</button>
									<time
										dateTime={event.at}
										title={dateTime(event.at)}
										className="shrink-0 whitespace-nowrap text-[10px] tabular-nums text-muted-foreground"
									>
										{eventTime.format(new Date(event.at))}
									</time>
								</div>
								<div className="mt-1 flex min-w-0 items-center gap-1.5 text-[11px]">
									<span
										className={`shrink-0 ${event.kind === "confirmed" ? "text-success" : "text-muted-foreground"}`}
									>
										{event.kind === "confirmed"
											? "Conversa confirmada"
											: "Solicitação registrada"}
									</span>
									<span aria-hidden="true" className="text-muted-foreground">
										·
									</span>
									<EntityLink
										compact
										kind="stores"
										id={event.storeId}
										name={event.store}
										className="min-h-6 min-w-0 truncate text-[11px] font-normal text-muted-foreground sm:min-h-6"
									>
										<span className="truncate">{event.store}</span>
									</EntityLink>
								</div>
							</div>
						</li>
					))}
				</ol>
			) : (
				<DashboardEmptyState
					title="Nenhuma atividade no período"
					description="Os próximos pedidos e confirmações aparecem por aqui."
				/>
			)}
		</section>
	);
}
export { ActivityList };
