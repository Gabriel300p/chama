import { Link } from "@tanstack/react-router";
import type { FlowStep } from "../content/types";

function FlowDetail({ step, panelId }: { step: FlowStep; panelId: string }) {
	return (
		<section
			id={panelId}
			className="flow-detail"
			aria-label={`Detalhe da etapa: ${step.title}`}
			aria-live="polite"
		>
			<p className="docs-eyebrow">{step.actor}</p>
			<h3>{step.title}</h3>
			<p>{step.detail}</p>
			<h4>Por que essa decisão</h4>
			<p>{step.rationale}</p>
			<p className="flow-rule-links">
				{step.rules.map((rule) => (
					<Link key={rule} to="/rules" hash="source">
						{rule}
					</Link>
				))}
			</p>
			<details key={step.id}>
				<summary>Exceções e continuidade ({step.exceptions.length})</summary>
				{step.exceptions.map((exception) => (
					<div className="flow-exception" key={exception.title}>
						<h4>{exception.title}</h4>
						<p>{exception.description}</p>
					</div>
				))}
			</details>
		</section>
	);
}
export { FlowDetail };
