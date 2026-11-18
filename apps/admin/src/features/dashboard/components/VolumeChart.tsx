import type { Period, volumeSeries } from "@chama/domain";
import { useReducedMotion } from "framer-motion";
import {
	Area,
	AreaChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { AnimatedNumber } from "./AnimatedNumber";
import { DashboardEmptyState } from "./DashboardEmptyState";
import { VolumeTooltip } from "./VolumeTooltip";

function VolumeChart({
	data,
	period,
	averageMinutes,
}: {
	data: ReturnType<typeof volumeSeries>;
	period: Period;
	averageMinutes: number | null;
}) {
	const total = data.reduce((sum, item) => sum + item.count, 0);
	const reduced = useReducedMotion();
	return (
		<section
			aria-labelledby="volume-heading"
			className="flex min-w-0 flex-1 flex-col rounded-2xl border border-border/60 bg-card p-4 sm:p-6"
		>
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h2
						id="volume-heading"
						className="themed:font-brand-heading themed:font-display font-display text-xl font-semibold"
					>
						Evolução das solicitações
					</h2>
					<p className="mt-2 text-xs leading-relaxed text-muted-foreground">
						Contatos agrupados pela data de criação.
					</p>
				</div>
				<p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
					<span aria-hidden="true" className="h-0.5 w-4 rounded bg-primary" />
					Solicitações
				</p>
			</div>
			{total ? (
				<section
					className="mt-6 flex min-h-64 w-full min-w-0 flex-1 overflow-x-auto overflow-y-hidden sm:min-h-72"
					aria-label="Horários das solicitações"
					// biome-ignore lint/a11y/noNoninteractiveTabindex: The scrollable chart supports keyboard panning.
					tabIndex={0}
				>
					<div
						className={
							period === "today" ? "min-w-160 flex-1" : "min-w-0 flex-1"
						}
					>
						<ResponsiveContainer width="100%" height="100%" minWidth={0}>
							<AreaChart
								data={data}
								margin={{ top: 16, right: 16, left: -12, bottom: 0 }}
								accessibilityLayer
								aria-label="Evolução das solicitações. Use as setas para consultar os pontos."
							>
								<CartesianGrid
									vertical={false}
									stroke="var(--border)"
									strokeOpacity={0.6}
								/>
								<XAxis
									dataKey="label"
									tickLine={false}
									axisLine={false}
									interval={period === "today" ? 0 : "preserveStartEnd"}
									minTickGap={8}
									tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
								/>
								<YAxis
									allowDecimals={false}
									tickLine={false}
									axisLine={false}
									tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
									width={40}
								/>
								<Tooltip
									content={VolumeTooltip}
									cursor={{
										stroke: "var(--muted-foreground)",
										strokeDasharray: "3 4",
										strokeOpacity: 0.5,
									}}
									isAnimationActive={!reduced}
									animationDuration={180}
								/>
								<Area
									type="monotone"
									dataKey="count"
									name="Solicitações"
									stroke="var(--primary)"
									strokeWidth={2.5}
									fill="var(--primary)"
									fillOpacity={0.05}
									activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
									isAnimationActive={!reduced}
									animationDuration={650}
									animationEasing="ease-out"
								/>
							</AreaChart>
						</ResponsiveContainer>
					</div>
				</section>
			) : (
				<DashboardEmptyState
					className="mt-6 min-h-64 flex-1 sm:min-h-72"
					illustration="volume"
					title="Nenhuma solicitação no período"
					description="Quando chegarem novos pedidos, você acompanha a evolução aqui."
				/>
			)}
			<div className="mt-4 border-t border-border/60 pt-3">
				<p className="text-xs leading-relaxed text-muted-foreground">
					Tempo médio até o retorno{" "}
					<span
						data-testid="period-average"
						className="ml-1 font-semibold text-foreground"
					>
						{averageMinutes === null ? (
							"—"
						) : (
							<>
								<AnimatedNumber value={averageMinutes} /> min
							</>
						)}
					</span>
				</p>
				<div className="sr-only">
					<table>
						<caption className="sr-only">
							Solicitações por horário ou dia
						</caption>
						<thead>
							<tr>
								<th scope="col" className="py-2 text-left font-medium">
									{period === "today" ? "Hora" : "Dia"}
								</th>
								<th scope="col" className="py-2 text-right font-medium">
									Solicitações
								</th>
							</tr>
						</thead>
						<tbody>
							{data.map((item) => (
								<tr key={item.key} className="border-t border-border/50">
									<th scope="row" className="py-2 text-left font-normal">
										{item.label}
									</th>
									<td className="py-2 text-right tabular-nums">{item.count}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</section>
	);
}
export { VolumeChart };
