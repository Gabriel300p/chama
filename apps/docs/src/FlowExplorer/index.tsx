import { Button, Modal } from "@chama/ui";
import { useId, useState } from "react";
import type { FlowDefinition } from "../content/types";
import { FlowDetail } from "../FlowDetail";
import { FlowDiagram } from "../FlowDiagram";

function FlowExplorer({ flow }: { flow: FlowDefinition }) {
	const [selected, setSelected] = useState(flow.steps[0].id);
	const [enlarged, setEnlarged] = useState(false);
	const panel = useId();
	const step = flow.steps.find((item) => item.id === selected) ?? flow.steps[0];
	return (
		<div className="flow-explorer" data-flow={flow.id}>
			<div className="flow-toolbar">
				<div>
					<span className="docs-chip">{flow.id}</span>
					<span> Caminho principal · selecione uma etapa</span>
				</div>
				<Button
					type="button"
					variant="outline"
					onClick={() => setEnlarged(true)}
				>
					Ampliar diagrama
				</Button>
			</div>
			<div className="flow-workspace">
				<FlowDiagram
					flow={flow}
					selected={selected}
					select={setSelected}
					panelId={panel}
				/>
				<FlowDetail step={step} panelId={panel} />
			</div>
			<p className="docs-note">
				{flow.id === "V00"
					? "O acompanhamento do Admin acontece em paralelo. Não é uma condição para confirmar conversa."
					: "As exceções ficam no detalhe da etapa. Este diagrama documenta o comportamento esperado; não cria registros ou confirma atendimentos."}
			</p>
			<details className="flow-text">
				<summary>Ler descrição completa sem interagir com o diagrama</summary>
				<ol>
					{flow.steps.map((item) => (
						<li key={item.id}>
							<strong>
								{item.actor} — {item.title}
							</strong>
							<p>{item.detail}</p>
						</li>
					))}
				</ol>
			</details>
			<Modal
				open={enlarged}
				onOpenChange={setEnlarged}
				title={`${flow.id} · ${flow.title}`}
				description="Visão ampliada. Selecione uma etapa para consultar decisões e exceções."
			>
				<div className="flow-expanded">
					<div className="flow-workspace">
						<FlowDiagram
							flow={flow}
							selected={selected}
							select={setSelected}
							panelId={`${panel}-expanded`}
							enlarged
						/>
						<FlowDetail step={step} panelId={`${panel}-expanded`} />
					</div>
				</div>
			</Modal>
		</div>
	);
}
export { FlowExplorer };
