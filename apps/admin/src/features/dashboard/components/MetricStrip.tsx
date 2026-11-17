import type { contactMetrics, Period } from "@chama/domain";
import {
	ChatsCircleIcon,
	CheckCircleIcon,
	ClockIcon,
} from "@phosphor-icons/react";
import { Link, useSearch } from "@tanstack/react-router";
import { contactsSearch } from "../../../shared/navigation";
import { AnimatedNumber } from "./AnimatedNumber";

function MetricStrip({
	metrics,
	period,
}: {
	metrics: ReturnType<typeof contactMetrics>;
	period: Period;
}) {
	const raw = useSearch({ strict: false });
	const items = [
		{
			label: "Solicitações",
			key: "total",
			value: metrics.total,
			note: "Criadas no período",
			Icon: ChatsCircleIcon,
			status: "all",
			color: "text-primary",
		},
		{
			label: "Encerradas",
			key: "confirmed",
			value: metrics.closed,
			note: "Dessas solicitações",
			Icon: CheckCircleIcon,
			status: "closed",
			color: "rounded-full bg-admin-teal p-0.5 text-admin-cream",
		},
		{
			label: "Aguardando entregador",
			key: "pending",
			value: metrics.pending,
			note: "Dessas solicitações",
			Icon: ClockIcon,
			status: "pending",
			color: "text-muted-foreground",
		},
		{
			label: "Aguardando Loja",
			key: "awaiting-store",
			value: metrics.awaitingStore,
			note: "Confirmação pendente",
			Icon: ClockIcon,
			status: "awaiting_store",
			color: "text-muted-foreground",
		},
	] as const;
	return (
		<section
			aria-label="Indicadores dos contatos"
			className="metrics grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4"
		>
			{items.map(({ label, key, value, note, Icon, status, color }) => (
				<article key={key} className="min-w-0">
					<Link
						to="/contatos"
						search={contactsSearch(raw, { period, status })}
						aria-label={`Ver ${label.toLowerCase()} do período`}
						className="block h-full rounded-2xl border border-border/60 bg-card p-2.5 transition-colors hover:bg-secondary/50 motion-reduce:transition-none sm:p-5"
					>
						<span className="flex min-h-10 items-start justify-between gap-1 sm:min-h-8">
							<span className="text-[11px] font-medium sm:text-sm">
								{label}
							</span>
							<Icon
								aria-hidden="true"
								className={`hidden size-5 shrink-0 sm:block ${color}`}
							/>
						</span>
						<span
							data-testid={`period-${key}`}
							className="mt-1 block font-display text-3xl font-semibold tracking-tight sm:text-4xl"
						>
							<AnimatedNumber value={value} />
						</span>
						<span className="mt-3 hidden text-xs text-muted-foreground sm:block">
							{note}
						</span>
					</Link>
				</article>
			))}
		</section>
	);
}
export { MetricStrip };
