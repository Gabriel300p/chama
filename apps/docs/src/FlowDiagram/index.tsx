import { useId } from "react";
import type { FlowDefinition } from "../content/types";

function FlowDiagram({
	flow,
	selected,
	select,
	panelId,
	enlarged = false,
}: {
	flow: FlowDefinition;
	selected: string;
	select: (id: string) => void;
	panelId: string;
	enlarged?: boolean;
}) {
	const marker = useId().replaceAll(":", "");
	return (
		<div className="flow-diagram" data-enlarged={enlarged}>
			<section
				className="flow-scroll"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: Named scroll region needs keyboard scrolling.
				tabIndex={0}
				aria-label={`Diagrama ${flow.id}; role horizontalmente para explorar`}
			>
				<div className="flow-canvas">
					<svg
						width="664"
						height="400"
						viewBox="0 0 664 400"
						aria-hidden="true"
					>
						<defs>
							<marker
								id={marker}
								viewBox="0 0 10 10"
								refX="9"
								refY="5"
								markerWidth="6"
								markerHeight="6"
								orient="auto-start-reverse"
							>
								<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
							</marker>
						</defs>
						{flow.edges.map((edge) => {
							const from = flow.steps.find((step) => step.id === edge.from);
							const to = flow.steps.find((step) => step.id === edge.to);
							if (!from || !to) return null;
							const sameRow = from.y === to.y;
							const right = to.x > from.x;
							const startX = sameRow ? from.x + (right ? 190 : 0) : from.x + 95;
							const endX = sameRow ? to.x + (right ? 0 : 190) : to.x + 95;
							const startY = sameRow ? from.y + 66 : from.y + 132;
							const endY = sameRow ? to.y + 66 : to.y;
							const midY = (startY + endY) / 2;
							const path = sameRow
								? `M${startX} ${startY} H${endX}`
								: `M${startX} ${startY} V${midY} H${endX} V${endY}`;
							return (
								<g
									key={`${edge.from}-${edge.to}`}
									data-parallel={Boolean(edge.label)}
								>
									<path
										d={path}
										fill="none"
										stroke="currentColor"
										strokeWidth="1.5"
										markerEnd={`url(#${marker})`}
									/>
									{edge.label && (
										<text x={(startX + endX) / 2 + 8} y={midY - 8}>
											{edge.label}
										</text>
									)}
								</g>
							);
						})}
					</svg>
					{flow.steps.map((step, index) => (
						<button
							key={step.id}
							type="button"
							className="flow-node"
							style={{ left: step.x, top: step.y }}
							aria-pressed={selected === step.id}
							aria-controls={panelId}
							onClick={() => select(step.id)}
						>
							<span className="flow-node-actor">
								{String(index + 1).padStart(2, "0")} · {step.actor}
							</span>
							<strong>{step.title}</strong>
							<span>{step.summary}</span>
						</button>
					))}
				</div>
			</section>
			<ol
				className="flow-mobile"
				aria-label={`Etapas do fluxo ${flow.id}`}
				lang="pt-BR"
			>
				{flow.steps.map((step, index) => (
					<li key={step.id}>
						<button
							type="button"
							aria-pressed={selected === step.id}
							aria-controls={panelId}
							onClick={() => select(step.id)}
						>
							<span className="flow-node-actor">
								{String(index + 1).padStart(2, "0")} · {step.actor}
							</span>
							<strong>{step.title}</strong>
							<span>{step.summary}</span>
						</button>
					</li>
				))}
			</ol>
		</div>
	);
}
export { FlowDiagram };
