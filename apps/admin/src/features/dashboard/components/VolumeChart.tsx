import { type Contact, type Period, volumeSeries } from "@chama/domain";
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
import { panel, sectionHeading } from "../../../shared/components/styles";

function VolumeChart({
	contacts,
	period,
}: {
	contacts: Contact[];
	period: Period;
}) {
	const data = volumeSeries(contacts, period);
	const reduced = useReducedMotion();
	const total = data.reduce((sum, item) => sum + item.count, 0);
	return (
		<section className={`${panel} min-w-0`} aria-label="Volume de solicitações">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className={sectionHeading}>Pedidos de retorno</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						{period === "today"
							? "Solicitações ao longo do dia"
							: "Solicitações ao longo do período"}
					</p>
				</div>
				<span className="flex items-center gap-2 text-xs text-muted-foreground">
					<span className="size-2 rounded-full bg-primary" />
					Solicitações
				</span>
			</div>
			<div
				className="mt-7 h-[240px] w-full min-w-0"
				role="img"
				aria-label={`${total} solicitações no período. Consulte a tabela de valores abaixo.`}
			>
				<ResponsiveContainer width="100%" height="100%" minWidth={0}>
					<AreaChart
						data={data}
						margin={{ top: 12, right: 8, left: -26, bottom: 0 }}
						accessibilityLayer={false}
					>
						<CartesianGrid
							vertical={false}
							stroke="var(--border)"
							strokeOpacity={0.55}
							strokeDasharray="3 5"
						/>
						<XAxis
							dataKey="label"
							tickLine={false}
							axisLine={false}
							minTickGap={34}
							tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
						/>
						<YAxis
							allowDecimals={false}
							tickLine={false}
							axisLine={false}
							tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
							width={48}
						/>
						<Tooltip
							contentStyle={{
								background: "var(--card)",
								border: "1px solid var(--border)",
								borderRadius: 12,
								color: "var(--foreground)",
								fontSize: 12,
							}}
							itemStyle={{ color: "var(--foreground)" }}
							formatter={(value) => [value, "Solicitações"]}
						/>
						<Area
							type="monotone"
							dataKey="count"
							stroke="var(--primary)"
							strokeWidth={2.5}
							fill="var(--primary)"
							fillOpacity={0.08}
							activeDot={{ r: 4, stroke: "var(--background)", strokeWidth: 2 }}
							isAnimationActive={!reduced}
							animationDuration={200}
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
			<details className="chart-values mt-4 text-xs text-muted-foreground">
				<summary className="flex min-h-12 w-fit items-center underline underline-offset-4">
					Ver valores
				</summary>
				<table className="mt-3">
					<caption className="sr-only">Solicitações por horário ou dia</caption>
					<thead>
						<tr>
							<th scope="col" className="py-2 text-left font-medium">
								Período
							</th>
							<th scope="col" className="py-2 text-right font-medium">
								Solicitações
							</th>
						</tr>
					</thead>
					<tbody>
						{data.map((item) => (
							<tr key={item.key}>
								<td className="border-t border-border/50 py-2">{item.label}</td>
								<td className="border-t border-border/50 py-2 text-right">
									{item.count}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</details>
		</section>
	);
}
export { VolumeChart };
