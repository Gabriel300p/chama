import { Button, Modal } from "@chama/ui";
import { useId, useState } from "react";
import { F01SheetLabels, F01Sheets } from "../content/f01";
import { F01Canvas } from "../F01Canvas";
import { F01Detail } from "../F01Detail";
import { F01Text } from "../F01Text";
import "./styles.css";

function F01Explorer() {
	const [position, setPosition] = useState({ sheet: "F01.1", node: "f-start" });
	const [enlarged, setEnlarged] = useState(false);
	const panelId = useId();
	const sheet =
		F01Sheets.find((item) => item.id === position.sheet) ?? F01Sheets[0];
	function navigate(targetSheet: string, node: string) {
		setPosition({ sheet: targetSheet, node });
	}
	function select(node: string) {
		navigate(sheet.id, node);
	}
	const workspace = (expanded: boolean) => (
		<div className="f01-workspace">
			<F01Canvas
				key={`${sheet.id}-${expanded}`}
				sheet={sheet}
				selected={position.node}
				select={select}
				panelId={`${panelId}-${expanded}`}
			/>
			<F01Detail
				sheet={sheet}
				selected={position.node}
				navigate={navigate}
				panelId={`${panelId}-${expanded}`}
			/>
		</div>
	);
	const navigation = (
		<fieldset className="f01-sheets" aria-label="Diagramas do F01">
			{F01Sheets.map((item, i) => (
				<button
					key={item.id}
					type="button"
					aria-pressed={sheet.id === item.id}
					onClick={() => navigate(item.id, item.nodes[0].id)}
				>
					<span>{item.id}</span>
					{F01SheetLabels[i]}
				</button>
			))}
		</fieldset>
	);
	return (
		<div className="f01-explorer" data-flow="F01">
			{navigation}
			<div className="f01-heading">
				<div>
					<h3>{sheet.title}</h3>
					<p>{sheet.entry}</p>
				</div>
				<Button variant="outline" onClick={() => setEnlarged(true)}>
					Ampliar diagrama
				</Button>
			</div>
			{workspace(false)}
			<p className="f01-legend">
				Círculo: início ou término · Retângulo: ação · Losango: decisão · Barras
				laterais: subprocesso · Hexágono: continuidade.
			</p>
			<div className="f01-notes">
				{sheet.annotations.map((note) => (
					<div key={note.id}>
						<h4>{note.title}</h4>
						<p>{note.body}</p>
					</div>
				))}
			</div>
			<F01Text />
			<Modal
				open={enlarged}
				onOpenChange={setEnlarged}
				title="F01 · Solicitar contato"
				description="Três diagramas conectados. Selecione um nó para consultar detalhes e continuidades."
			>
				<div className="f01-expanded">
					{navigation}
					<h3>{sheet.title}</h3>
					{workspace(true)}
				</div>
			</Modal>
		</div>
	);
}
export { F01Explorer };
