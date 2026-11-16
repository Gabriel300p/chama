import type { DiagramNode } from "../content/f01-types";

function F01Node({
	node,
	selected,
	select,
	panelId,
}: {
	node: DiagramNode;
	selected: boolean;
	select: () => void;
	panelId: string;
}) {
	const { width: w, height: h } = node;
	const lines = node.label.split("\n");
	const label = node.labelBox;
	const textX = label ? label.x + label.width / 2 - node.x : w / 2;
	const textY = label ? label.y + label.height / 2 - node.y : h / 2;
	return (
		// biome-ignore lint/a11y/useSemanticElements: SVG g requires button semantics; HTML button cannot contain these vector shapes.
		<g
			className="f01-node"
			data-node={node.id}
			data-kind={node.kind}
			data-tone={node.tone}
			data-end={node.end}
			transform={`translate(${node.x} ${node.y})`}
			role="button"
			tabIndex={0}
			aria-label={node.label.replaceAll("\n", " ")}
			aria-pressed={selected}
			aria-controls={panelId}
			onClick={select}
			onKeyDown={(event) => {
				if (event.key !== "Enter" && event.key !== " ") return;
				event.preventDefault();
				select();
			}}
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
			{(node.kind === "action" || node.kind === "subprocess") && (
				<rect
					className="f01-shape"
					width={w}
					height={h}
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
		</g>
	);
}
export { F01Node };
