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
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
			<div className={"docs-demo-controls flex flex-wrap gap-5 mb-6"}>
				<label className={"docs-check [&_input]:w-4.5 [&_input]:h-4.5"}>
					<input
						type="checkbox"
						checked={compact}
						onChange={(e) => setCompact(e.target.checked)}
					/>
					Compacto
				</label>
				<label className={"docs-check [&_input]:w-4.5 [&_input]:h-4.5"}>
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
						className={
							'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
						}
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
