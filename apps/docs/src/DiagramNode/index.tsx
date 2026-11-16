import type { KeyboardEvent } from "react";
import type { DiagramNode as DiagramNodeData } from "../content/diagram-types";

function DiagramNode({
	node,
	selected,
	select,
	panelId,
}: {
	node: DiagramNodeData;
	selected: boolean;
	select: () => void;
	panelId: string;
}) {
	const { width: w, height: h } = node;
	const interactive = node.interactive !== false;
	const lines = node.label.split("\n");
	const label = node.labelBox;
	const textX = label ? label.x + label.width / 2 - node.x : w / 2;
	const textY = label ? label.y + label.height / 2 - node.y : h / 2;
	const interaction = interactive
		? {
				role: "button" as const,
				tabIndex: 0,
				"aria-pressed": selected,
				"aria-controls": panelId,
				onClick: select,
				onKeyDown: (event: KeyboardEvent<SVGGElement>) => {
					if (event.key !== "Enter" && event.key !== " ") return;
					event.preventDefault();
					select();
				},
			}
		: {};
	return (
		<g
			{...interaction}
			className="f01-node"
			data-node={node.id}
			data-interactive={interactive}
			data-kind={node.kind}
			data-tone={node.tone}
			data-end={node.end}
			transform={`translate(${node.x} ${node.y})`}
			aria-label={node.label.replaceAll("\n", " ") || undefined}
		>
			<title>{node.label}</title>
			{node.kind === "event" && (
				<ellipse
					className="f01-shape"
					cx={w / 2}
					cy={h / 2}
					rx={w / 2}
					ry={h / 2}
				/>
			)}
			{node.kind === "decision" && (
				<polygon
					className="f01-shape"
					points={`${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`}
				/>
			)}
			{node.kind === "continuation" && (
				<polygon
					className="f01-shape"
					points={`${w * 0.13},0 ${w * 0.87},0 ${w},${h / 2} ${w * 0.87},${h} ${w * 0.13},${h} 0,${h / 2}`}
				/>
			)}
			{(node.kind === "action" ||
				node.kind === "subprocess" ||
				node.kind === "frame") && (
				<rect
					className="f01-shape"
					width={w}
					height={h}
					strokeDasharray={node.dashed ? "6 5" : undefined}
					strokeOpacity={node.borderless ? 0 : 1}
					rx={node.kind === "action" ? 7 : 0}
				/>
			)}
			{node.kind === "subprocess" && (
				<path
					className="f01-bars"
					d={`M ${w * 0.055} 0 V ${h} M ${w * 0.945} 0 V ${h}`}
				/>
			)}
			<rect
				className="f01-focus"
				x={-6}
				y={-6}
				width={w + 12}
				height={h + 12}
				rx={8}
			/>
			{node.fontSize ? (
				<foreignObject
					x={label ? label.x - node.x : 0}
					y={label ? label.y - node.y : 0}
					width={label?.width ?? w}
					height={label?.height ?? h}
				>
					<div
						className="diagram-cell-text"
						style={{
							fontSize: node.fontSize,
							fontWeight: node.bold ? 600 : 400,
							textAlign: node.align === "left" ? "left" : "center",
							padding:
								node.kind === "text" || node.kind === "event" ? 0 : "6px 12px",
						}}
					>
						{node.label}
					</div>
				</foreignObject>
			) : (
				<text
					className="f01-node-label"
					x={textX}
					y={textY}
					textAnchor="middle"
					fontSize={node.kind === "event" ? 14 : 17}
				>
					{lines.map((line, i) => (
						<tspan
							key={line}
							x={textX}
							dy={i === 0 ? `${-(lines.length - 1) * 0.6 + 0.35}em` : "1.2em"}
						>
							{line}
						</tspan>
					))}
				</text>
			)}
		</g>
	);
}
export { DiagramNode };
