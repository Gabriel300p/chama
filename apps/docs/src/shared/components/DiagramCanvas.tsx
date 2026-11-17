import { Button } from "@chama/ui/button";
import { useEffect, useId, useRef, useState } from "react";
import type { DiagramModel } from "../content/diagram-model";
import type { DiagramSheet } from "../content/diagram-types";
import { DiagramEdge } from "./DiagramEdge/DiagramEdge";
import { DiagramNode } from "./DiagramNode";

function DiagramCanvas({
	sheet,
	model,
	selected,
	select,
	panelId,
}: {
	sheet: DiagramSheet;
	model: DiagramModel;
	selected: string;
	select: (id: string) => void;
	panelId: string;
}) {
	const viewport = useRef<HTMLElement>(null);
	const drag = useRef<{
		x: number;
		y: number;
		left: number;
		top: number;
	} | null>(null);
	const [width, setWidth] = useState(900);
	const [zoom, setZoom] = useState<number | null>(null);
	const markerId = useId();
	useEffect(() => {
		const element = viewport.current;
		if (!element) return;
		const observer = new ResizeObserver(([entry]) =>
			setWidth(entry.contentRect.width),
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, []);
	const fit = Math.min(1, width / sheet.bounds.width);
	const scale = zoom ?? fit;
	function changeZoom(delta: number) {
		setZoom(Math.min(2, Math.max(0.2, scale + delta)));
	}
	function resetView() {
		setZoom(null);
		viewport.current?.scrollTo({ top: 0, left: 0 });
	}
	return (
		<div className={"f01-canvas min-w-0"}>
			<fieldset
				className={
					"f01-zoom flex items-center gap-2 p-3 flex-wrap border-b [border-bottom-style:solid] border-b-(--border) [&_output]:min-w-10 [&_output]:text-center [&_output]:text-size-label [&_output]:tabular-nums max-600:gap-1.5"
				}
				aria-label="Escala do diagrama"
			>
				<Button
					variant="outline"
					size="sm"
					aria-label="Diminuir zoom"
					disabled={scale <= 0.2}
					onClick={() => changeZoom(-0.2)}
				>
					−
				</Button>
				<output aria-label="Zoom atual">{Math.round(scale * 100)}%</output>
				<Button
					variant="outline"
					size="sm"
					aria-label="Aumentar zoom"
					disabled={scale >= 2}
					onClick={() => changeZoom(0.2)}
				>
					+
				</Button>
				<Button variant="outline" size="sm" onClick={resetView}>
					Ajustar à área
				</Button>
				<Button variant="ghost" size="sm" onClick={() => setZoom(1)}>
					100%
				</Button>
			</fieldset>
			<p
				className={
					"f01-help m-0 py-2.5 px-3.5 text-size-xs text-(--muted-foreground)"
				}
			>
				Selecione um nó para ler o detalhe. Amplie e arraste o fundo para
				percorrer. No teclado: Tab, Enter e setas na área; + / − para zoom, 0
				para ajustar.
			</p>
			<section
				ref={viewport}
				className={
					"f01-viewport overflow-auto max-h-[52vh] min-h-40 bg-(--background) overscroll-contain touch-pan-x pan-y motion-reduce:scroll-auto"
				}
				style={{ height: Math.max(160, sheet.bounds.height * scale + 16) }}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable diagram needs keyboard pan and zoom.
				tabIndex={0}
				aria-label={`Área navegável de ${sheet.id}`}
				onPointerDown={(event) => {
					if (event.button !== 0 || !(event.target instanceof Element)) return;
					if (event.target.closest(".f01-node, text")) return;
					const element = event.currentTarget;
					drag.current = {
						x: event.clientX,
						y: event.clientY,
						left: element.scrollLeft,
						top: element.scrollTop,
					};
					element.setPointerCapture(event.pointerId);
				}}
				onPointerMove={(event) => {
					if (!drag.current) return;
					event.currentTarget.scrollLeft =
						drag.current.left - (event.clientX - drag.current.x);
					event.currentTarget.scrollTop =
						drag.current.top - (event.clientY - drag.current.y);
				}}
				onPointerUp={() => {
					drag.current = null;
				}}
				onPointerCancel={() => {
					drag.current = null;
				}}
				onLostPointerCapture={() => {
					drag.current = null;
				}}
				onKeyDown={(event) => {
					if (event.target !== event.currentTarget) return;
					const movements: Record<string, [number, number]> = {
						ArrowLeft: [-100, 0],
						ArrowRight: [100, 0],
						ArrowUp: [0, -100],
						ArrowDown: [0, 100],
					};
					if (movements[event.key]) {
						event.preventDefault();
						const [left, top] = movements[event.key];
						event.currentTarget.scrollBy({ left, top });
					}
					if (event.key === "+" || event.key === "=") {
						event.preventDefault();
						changeZoom(0.2);
					}
					if (event.key === "-") {
						event.preventDefault();
						changeZoom(-0.2);
					}
					if (event.key === "0") {
						event.preventDefault();
						resetView();
					}
				}}
			>
				{/* biome-ignore lint/a11y/useSemanticElements: SVG groups contain interactive vector nodes; fieldset is not valid SVG. */}
				<svg
					className={
						"f01-svg block max-w-none text-(--f01-edge) font-[family-name:inherit] [&_text]:fill-(--foreground) [&_text]:select-text [&_.f01-node:focus-visible]:outline-none"
					}
					width={sheet.bounds.width * scale}
					height={sheet.bounds.height * scale}
					viewBox={`${sheet.bounds.x} ${sheet.bounds.y} ${sheet.bounds.width} ${sheet.bounds.height}`}
					role="group"
					aria-label={`${sheet.id} — ${sheet.title}`}
				>
					<title>{sheet.title}</title>
					<defs>
						<marker
							id={markerId}
							markerWidth="8"
							markerHeight="8"
							refX="7"
							refY="4"
							orient="auto"
						>
							<path d="M 0 0 L 8 4 L 0 8 Z" fill="currentColor" />
						</marker>
					</defs>
					{sheet.lanes.map((lane) => (
						<g
							key={lane.id}
							className={
								"f01-lane [&_rect]:fill-(--f01-lane) [&_rect]:stroke-(--border) [&_.f01-lane-header]:fill-(--f01-header)"
							}
							data-lane={lane.id}
						>
							<rect
								x={lane.x}
								y={lane.y}
								width={lane.width}
								height={lane.height}
							/>
							<rect
								className="f01-lane-header"
								x={lane.x}
								y={lane.y}
								width={lane.headerWidth}
								height={lane.height}
							/>
							<text
								x={lane.x + lane.headerWidth / 2}
								y={lane.y + lane.height / 2}
								textAnchor="middle"
								fontSize="16"
								fontWeight="600"
							>
								{lane.label}
							</text>
							<text
								x={lane.x + lane.headerWidth / 2}
								y={lane.y + lane.height - 25}
								textAnchor="middle"
								fontSize="12"
							>
								{lane.description}
							</text>
						</g>
					))}
					{sheet.nodes
						.filter((node) => node.interactive === false)
						.map((node) => (
							<DiagramNode
								key={node.id}
								node={node}
								selected={false}
								select={() => {}}
								panelId={panelId}
							/>
						))}
					{sheet.edges.map((edge) => (
						<DiagramEdge
							key={edge.id}
							edge={edge}
							source={model.nodesById.get(edge.source)}
							target={model.nodesById.get(edge.target)}
							markerId={markerId}
						/>
					))}
					{sheet.nodes
						.filter((node) => node.interactive !== false)
						.map((node) => (
							<DiagramNode
								key={node.id}
								node={node}
								selected={selected === node.id}
								select={() => select(node.id)}
								panelId={panelId}
							/>
						))}
					{sheet.references.map((reference) => (
						<text
							key={reference.id}
							data-reference={reference.id}
							x={reference.x + reference.width / 2}
							y={reference.y + reference.height / 2}
							textAnchor="middle"
							fontSize="12"
						>
							{reference.label}
						</text>
					))}
				</svg>
			</section>
		</div>
	);
}
export { DiagramCanvas };
