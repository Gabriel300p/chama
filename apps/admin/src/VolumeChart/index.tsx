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

function VolumeChart({
	contacts,
	period,
}: {
	contacts: Contact[];
	period: Period;
}) {
	const data = volumeSeries(contacts, period);
	const reduced = useReducedMotion();
	const total = data.reduce((sum, d) => sum + d.count, 0);
	return (
		<section className="chart-panel">
			<div className="section-title">
				<div>
					<h2>Pedidos de retorno</h2>
					<p>
						{period === "today" ? "Ao longo do dia" : "Ao longo do período"}
					</p>
				</div>
				<span className="chart-legend">
					<i />
					Solicitações
				</span>
			</div>
			<div
				className="chart"
				role="img"
				aria-label={`${total} solicitações no período. Consulte a tabela de valores abaixo.`}
			>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart
						data={data}
						margin={{ top: 16, right: 16, left: -24, bottom: 0 }}
					>
						<CartesianGrid
							vertical={false}
							stroke="var(--border)"
							strokeDasharray="3 4"
						/>
						<XAxis
							dataKey="label"
							tickLine={false}
							axisLine={false}
							minTickGap={30}
							tick={{ fill: "#596273", fontSize: 12 }}
						/>
						<YAxis
							allowDecimals={false}
							tickLine={false}
							axisLine={false}
							tick={{ fill: "#596273", fontSize: 12 }}
						/>
						<Tooltip
							contentStyle={{
								borderRadius: 12,
								border: "1px solid #E4E7EC",
								color: "#20252B",
								fontFamily: "inherit",
							}}
							formatter={(value) => [value, "Solicitações"]}
						/>
						<Area
							type="monotone"
							dataKey="count"
							stroke="#B84E38"
							strokeWidth={2.5}
							fill="#FDEAE5"
							activeDot={{ r: 5 }}
							isAnimationActive={!reduced}
							animationDuration={220}
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
			<details className="chart-values">
				<summary>Ver valores</summary>
				<table>
					<caption className="sr-only">Solicitações por horário ou dia</caption>
					<thead>
						<tr>
							<th>Período</th>
							<th>Solicitações</th>
						</tr>
					</thead>
					<tbody>
						{data.map((d) => (
							<tr key={d.key}>
								<td>{d.label}</td>
								<td>{d.count}</td>
							</tr>
						))}
					</tbody>
				</table>
			</details>
		</section>
	);
}
export { VolumeChart };
