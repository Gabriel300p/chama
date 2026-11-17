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
			className="h-full min-w-0 rounded-2xl border border-border/60 bg-card p-4 sm:p-6"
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
				<div className="mt-6 h-64 w-full min-w-0 sm:h-72">
					<ResponsiveContainer width="100%" height="100%" minWidth={0}>
						<AreaChart
							data={data}
							margin={{ top: 16, right: 8, left: -12, bottom: 0 }}
							accessibilityLayer
							aria-label="Evolução das solicitações. Use as setas para consultar os pontos ou abra a tabela de valores."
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
								minTickGap={28}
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
			) : (
				<DashboardEmptyState
					className="mt-6 h-64 sm:h-72"
					title="Nenhuma solicitação no período"
					description="Quando chegarem novos pedidos, você acompanha a evolução aqui."
				/>
			)}
			<div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border/60 pt-3">
				<p className="text-xs leading-relaxed text-muted-foreground">
					Tempo médio até a confirmação{" "}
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
				<details className="chart-values w-full text-xs text-muted-foreground sm:w-auto">
					<summary className="flex min-h-12 w-fit cursor-pointer items-center rounded underline-offset-4 hover:underline">
						Ver valores
					</summary>
					<div className="max-h-52 overflow-y-auto">
						<table className="w-full min-w-44">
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
										<td className="py-2 text-right tabular-nums">
											{item.count}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</details>
			</div>
		</section>
	);
}
export { VolumeChart };
