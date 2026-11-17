import { Button } from "@chama/ui/button";
import { Modal } from "@chama/ui/modal";
import { useLocation } from "@tanstack/react-router";
import { useId, useMemo, useState } from "react";
import { DiagramDownloads } from "../content/diagram-downloads";
import { indexDiagram } from "../content/diagram-model";
import type {
	DiagramExplanation,
	DiagramSheet,
} from "../content/diagram-types";
import { DiagramCanvas } from "../DiagramCanvas";
import { DiagramDetail } from "../DiagramDetail";
import { DiagramText } from "../DiagramText";
import "./styles.css";

function DiagramExplorer({
	sheets,
	explanations = {},
	labels,
	title,
	id,
}: {
	sheets: DiagramSheet[];
	explanations?: Record<string, DiagramExplanation>;
	labels?: string[];
	title: string;
	id: string;
}) {
	const hash = useLocation({ select: (location) => location.hash });
	const [position, setPosition] = useState<{
		hash: string;
		sheet: string;
		node: string;
	} | null>(null);
	const [enlarged, setEnlarged] = useState(false);
	const panelId = useId();
	const requested = hash.replace("diagram-", "");
	const sheet =
		sheets.find(
			(item) =>
				item.id === (position?.hash === hash ? position.sheet : requested),
		) ?? sheets[0];
	const model = useMemo(() => indexDiagram(sheet), [sheet]);
	const firstNode =
		sheet.nodes.find((node) => node.interactive !== false) ?? sheet.nodes[0];
	const selected =
		position?.hash === hash && position.sheet === sheet.id
			? position.node
			: firstNode.id;
	function navigate(targetSheet: string, node: string) {
		setPosition({ hash, sheet: targetSheet, node });
	}
	const workspace = (expanded: boolean) => (
		<div className="f01-workspace">
			<DiagramCanvas
				key={`${sheet.id}-${expanded}`}
				sheet={sheet}
				model={model}
				selected={selected}
				select={(node) => navigate(sheet.id, node)}
				panelId={`${panelId}-${expanded}`}
			/>
			<DiagramDetail
				sheet={sheet}
				model={model}
				selected={selected}
				explanations={explanations}
				navigate={navigate}
				panelId={`${panelId}-${expanded}`}
			/>
		</div>
	);
	const navigation = (
		<fieldset className="f01-sheets" aria-label={`Diagramas do ${id}`}>
			{sheets.map((item, i) => (
				<button
					type="button"
					key={item.id}
					aria-pressed={sheet.id === item.id}
					onClick={() =>
						navigate(
							item.id,
							(
								item.nodes.find((node) => node.interactive !== false) ??
								item.nodes[0]
							).id,
						)
					}
				>
					<span>{item.id}</span>
					{labels?.[i] ?? item.title}
				</button>
			))}
		</fieldset>
	);
	return (
		<div
			className="f01-explorer diagram-explorer"
			data-flow={id}
			data-sheet={sheet.id}
		>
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
				{sheet.category === "sequence"
					? "Linhas tracejadas verticais: linhas de vida. O quadro condicional contém somente mensagens após registro confirmado."
					: sheet.category === "blueprint"
						? "Colunas: etapas. Raias: camadas do serviço. Apoio é opcional e paralelo à confirmação."
						: "Círculo: início ou término · Retângulo: ação ou estado · Losango: decisão · Barras laterais: subprocesso · Hexágono: continuidade."}
			</p>
			<div className="f01-notes">
				{sheet.annotations.map((note) => (
					<div key={note.id}>
						<h4>{note.title}</h4>
						<p>{note.body}</p>
					</div>
				))}
			</div>
			{DiagramDownloads[sheet.id] && (
				<p>
					<a href={DiagramDownloads[sheet.id]} download>
						Baixar original editável · {sheet.id}
					</a>
				</p>
			)}
			<DiagramText sheets={sheets} explanations={explanations} />
			<Modal
				open={enlarged}
				onOpenChange={setEnlarged}
				title={title}
				description="Selecione um elemento para consultar detalhes, caminhos e continuidades."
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
export { DiagramExplorer };
