import { MetricCard } from "@chama/ui/metric-card";
import { ChartBarIcon } from "@phosphor-icons/react";
import { useId, useState } from "react";

export function MetricDemo() {
	const [compact, setCompact] = useState(false);
	const [inline, setInline] = useState(false);
	const [tone, setTone] = useState<
		| "neutral"
		| "success"
		| "danger"
		| "info"
		| "warning"
		| "accent"
		| "negative"
		| "positive"
	>("neutral");
	const id = useId();
	return (
		<div className="docs-component-demo">
			<div className="docs-demo-controls">
				<label className="docs-check">
					<input
						type="checkbox"
						checked={compact}
						onChange={(e) => setCompact(e.target.checked)}
					/>
					Compacto
				</label>
				<label className="docs-check">
					<input
						type="checkbox"
						checked={inline}
						onChange={(e) => setInline(e.target.checked)}
					/>
					Sem cartão
				</label>
				<div>
					<label htmlFor={id}>Tom do indicador</label>
					<select
						id={id}
						value={tone}
						onChange={(e) => setTone(e.target.value as typeof tone)}
					>
						{[
							"neutral",
							"accent",
							"success",
							"positive",
							"danger",
							"negative",
							"info",
							"warning",
						].map((value) => (
							<option key={value}>{value}</option>
						))}
					</select>
				</div>
			</div>
			<MetricCard
				label="Contatos demonstrativos"
				value="42"
				caption="Exemplo fictício · sem dados de operação"
				density={compact ? "compact" : "comfortable"}
				layout={inline ? "inline" : "card"}
				icon={<ChartBarIcon />}
				tone={tone}
				trend={{ label: "Variação demonstrativa", value: "+4", tone }}
			/>
			<pre>
				<code>{`<MetricCard label="Contatos demonstrativos" value="42"\n  density="${compact ? "compact" : "comfortable"}" layout="${inline ? "inline" : "card"}"\n  tone="${tone}" />`}</code>
			</pre>
		</div>
	);
}
