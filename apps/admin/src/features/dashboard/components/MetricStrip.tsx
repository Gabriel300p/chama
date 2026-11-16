import type { contactMetrics } from "@chama/domain";
import {
	ChatsCircleIcon,
	CheckCircleIcon,
	ClockIcon,
	TimerIcon,
} from "@phosphor-icons/react";

function MetricStrip({
	metrics,
}: {
	metrics: ReturnType<typeof contactMetrics>;
}) {
	const items = [
		{
			label: "Solicitações",
			value: metrics.total,
			note: "Criadas no período",
			icon: ChatsCircleIcon,
		},
		{
			label: "Aguardando retorno",
			value: metrics.pending,
			note: "Conversas ainda pendentes",
			icon: ClockIcon,
		},
		{
			label: "Conversas confirmadas",
			value: metrics.attended,
			note: "Confirmadas pelo entregador",
			icon: CheckCircleIcon,
		},
		{
			label: "Tempo médio até conversar",
			value:
				metrics.averageMinutes === null ? "—" : `${metrics.averageMinutes} min`,
			note:
				metrics.averageMinutes === null
					? "Sem conversas confirmadas"
					: "Entre pedido e confirmação",
			icon: TimerIcon,
		},
	];
	return (
		<section
			aria-label="Indicadores dos contatos"
			className="metrics grid grid-cols-2 gap-3 xl:grid-cols-4"
		>
			{items.map(({ label, value, note, icon: Icon }) => (
				<article key={label} className="rounded-2xl bg-card p-4 sm:p-6">
					<div className="mb-4 flex min-h-10 items-start justify-between gap-3">
						<p className="text-xs text-muted-foreground sm:text-sm">{label}</p>
						<Icon
							aria-hidden="true"
							className="size-5 shrink-0 text-muted-foreground"
						/>
					</div>
					<p className="font-display text-[28px] font-[550] leading-none tracking-tight tabular-nums sm:text-[36px]">
						{value}
					</p>
					<p className="mt-3 text-[11px] text-muted-foreground">{note}</p>
				</article>
			))}
		</section>
	);
}
export { MetricStrip };
