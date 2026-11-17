import { Button } from "@chama/ui/button";
import { Modal } from "@chama/ui/modal";
import { useLocation } from "@tanstack/react-router";
import { useId, useMemo, useState } from "react";
import { DiagramDownloads } from "../../content/diagram-downloads";
import { indexDiagram } from "../../content/diagram-model";
import type {
	DiagramExplanation,
	DiagramSheet,
} from "../../content/diagram-types";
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
		<div
			className={
				"f01-workspace grid grid-cols-[minmax(0,_1fr)_272px] border border-solid border-(--border) max-1199:grid-cols-1"
			}
		>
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
		<fieldset
			className={
				'f01-sheets flex border-b [border-bottom-style:solid] border-b-(--border) mb-6 gap-0.5 [&_button]:flex-1 [&_button]:text-left [&_button]:py-3 [&_button]:px-3.5 [&_button]:border-b-3 [&_button]:[border-bottom-style:solid] [&_button]:border-b-transparent [&_button]:text-size-sm [&_button]:cursor-pointer [&_button_span]:block [&_button_span]:text-size-xs [&_button_span]:text-(--muted-foreground) [&_button_span]:mb-1 [&_button[aria-pressed="true"]]:border-b-(--docs-link) [&_button[aria-pressed="true"]]:bg-(--secondary) max-600:flex-col max-600:[&_button]:border-b-0 max-600:[&_button]:border-l-3 max-600:[&_button]:[border-bottom-style:solid] max-600:[&_button]:[border-left-style:solid] max-600:[&_button]:border-l-transparent max-600:[&_button]:py-2.5 max-600:[&_button]:px-3 max-600:[&_button[aria-pressed="true"]]:border-l-(--docs-link) max-600:[&_button_span]:inline max-600:[&_button_span]:mr-2 flex-wrap [&_button]:min-w-40'
			}
			aria-label={`Diagramas do ${id}`}
		>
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
			className={"f01-explorer diagram-explorer min-w-0"}
			data-flow={id}
			data-sheet={sheet.id}
		>
			{navigation}
			<div
				className={
					"f01-heading flex justify-between items-start gap-6 mb-4.5 [&_h3]:text-size-xl [&_h3]:mt-0 [&_h3]:mx-0 [&_h3]:mb-2 [&_h3]:font-semibold [&_p]:text-size-label [&_p]:text-(--muted-foreground) [&_p]:m-0 [&_>_button]:shrink-0 max-600:flex-col max-600:gap-3"
				}
			>
				<div>
					<h3 className="themed:font-brand-heading themed:font-display">
						{sheet.title}
					</h3>
					<p>{sheet.entry}</p>
				</div>
				<Button variant="outline" onClick={() => setEnlarged(true)}>
					Ampliar diagrama
				</Button>
			</div>
			{workspace(false)}
			<p
				className={
					"f01-legend text-size-xs text-(--muted-foreground) mt-3 mx-0 mb-6"
				}
			>
				{sheet.category === "sequence"
					? "Linhas tracejadas verticais: linhas de vida. O quadro condicional contém somente mensagens após registro confirmado."
					: sheet.category === "blueprint"
						? "Colunas: etapas. Raias: camadas do serviço. Apoio é opcional e paralelo à confirmação."
						: "Círculo: início ou término · Retângulo: ação ou estado · Losango: decisão · Barras laterais: subprocesso · Hexágono: continuidade."}
			</p>
			<div
				className={
					"f01-notes grid grid-cols-[repeat(auto-fit,_minmax(240px,_1fr))] gap-6 my-6 mx-0 [&_>_div]:border-l-3 [&_>_div]:[border-left-style:solid] [&_>_div]:border-l-(--border) [&_>_div]:pl-4 [&_h4]:text-size-xs [&_h4]:font-semibold [&_h4]:mb-2 [&_h4]:text-(--muted-foreground) [&_p]:text-size-sm max-600:grid-cols-1"
				}
			>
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
				<div
					className={
						"f01-expanded min-w-0 [&_a]:text-(--docs-link) [&_a]:underline overflow-auto text-(--foreground) [&_>_h3]:text-size-xl [&_>_h3]:mt-0 [&_>_h3]:mx-0 [&_>_h3]:mb-4 [&_.f01-viewport]:max-h-[60vh]"
					}
				>
					{navigation}
					<h3 className="themed:font-brand-heading themed:font-display">
						{sheet.title}
					</h3>
					{workspace(true)}
				</div>
			</Modal>
		</div>
	);
}
export { DiagramExplorer };
