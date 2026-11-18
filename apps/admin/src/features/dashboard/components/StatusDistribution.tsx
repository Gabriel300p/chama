import type { contactMetrics, Period } from "@chama/domain";
import { Link, useSearch } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { contactsSearch } from "../../../shared/navigation";
import { AnimatedNumber } from "./AnimatedNumber";
import { DashboardEmptyState } from "./DashboardEmptyState";

function StatusDistribution({
	metrics,
	period,
}: {
	metrics: ReturnType<typeof contactMetrics>;
	period: Period;
}) {
	const raw = useSearch({ strict: false });
	const reduced = useReducedMotion();
	const rate = metrics.total
		? Math.round((metrics.closed / metrics.total) * 100)
		: null;
	return (
		<section
			aria-labelledby="status-heading"
			className="flex min-w-0 flex-1 flex-col rounded-2xl border border-border/60 bg-card p-5 sm:p-6"
		>
			<h2
				id="status-heading"
				className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold"
			>
				Situação das solicitações
			</h2>
			<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
				Do grupo criado no período. Encerramento automático não representa
				confirmação da Loja.
			</p>
			<div className="flex flex-1 items-center justify-center py-2">
				{rate === null ? (
					<DashboardEmptyState
						illustration="status"
						className="min-h-0 py-0"
						title="Sem solicitações para comparar"
						description="Pedidos aguardando, retornos informados e dispensas aparecem aqui."
					/>
				) : (
					<div className="relative aspect-square w-52 max-w-full">
						<svg
							viewBox="0 0 160 160"
							role="img"
							aria-label={
								rate === null
									? "Sem solicitações para calcular a proporção"
									: `${rate}% das solicitações do período estão encerradas`
							}
							className="size-full -rotate-90"
						>
							<circle
								cx="80"
								cy="80"
								r="64"
								fill="none"
								strokeWidth="12"
								className="stroke-muted-foreground/55"
							/>
							{rate !== null && (
								<motion.circle
									cx="80"
									cy="80"
									r="64"
									fill="none"
									strokeWidth="12"
									pathLength="100"
									initial={reduced ? false : { strokeDasharray: "0 100" }}
									animate={{ strokeDasharray: `${rate} 100` }}
									transition={{
										duration: reduced ? 0 : 0.65,
										ease: [0.22, 1, 0.36, 1],
									}}
									strokeLinecap={rate === 0 || rate === 100 ? "butt" : "round"}
									className="stroke-admin-teal"
								/>
							)}
							{metrics.pending > 0 && (
								<circle
									cx="80"
									cy="80"
									r="64"
									fill="none"
									strokeWidth="12"
									pathLength="100"
									strokeDasharray={`${(metrics.pending / metrics.total) * 100} 100`}
									strokeDashoffset={-((metrics.closed / metrics.total) * 100)}
									className="stroke-warning"
								/>
							)}
						</svg>
						<div
							aria-hidden="true"
							className="absolute inset-0 flex flex-col items-center justify-center gap-2"
						>
							<span
								data-testid="confirmation-rate"
								className="font-display text-4xl leading-none font-semibold tracking-tight lg:text-3xl xl:text-4xl"
							>
								{rate === null ? (
									"—"
								) : (
									<>
										<AnimatedNumber value={rate} />%
									</>
								)}
							</span>
							<span className="text-xs leading-5 text-muted-foreground">
								encerradas
							</span>
						</div>
					</div>
				)}
			</div>
			<div className="grid text-xs">
				{(
					[
						{
							status: "closed",
							label: "Encerradas",
							count: metrics.closed,
						},
						{ status: "pending", label: "Aguardando", count: metrics.pending },
						{
							status: "awaiting_store",
							label: "Aguardando Loja",
							count: metrics.awaitingStore,
						},
					] as const
				).map((item) => (
					<Link
						key={item.status}
						to="/contatos"
						search={contactsSearch(raw, { period, status: item.status })}
						aria-label={`Ver ${item.label.toLowerCase()} do período pela situação`}
						className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-2 transition-colors hover:bg-secondary/50 motion-reduce:transition-none"
					>
						<span className="inline-flex items-center gap-2 text-muted-foreground">
							<span
								aria-hidden="true"
								className={`size-2 rounded-full ${item.status === "closed" ? "bg-admin-teal" : item.status === "pending" ? "bg-warning" : "bg-muted-foreground/55"}`}
							/>
							{item.label}
						</span>
						<span className="font-semibold tabular-nums">
							<AnimatedNumber value={item.count} />
						</span>
					</Link>
				))}
			</div>
		</section>
	);
}
export { StatusDistribution };
