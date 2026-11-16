import type { DiagramEdge, DiagramNode } from "../content/f01-types";
import { edgeGeometry } from "./geometry";

function F01Edge({
	edge,
	nodes,
	markerId,
}: {
	edge: DiagramEdge;
	nodes: DiagramNode[];
	markerId: string;
}) {
	const source = nodes.find((node) => node.id === edge.source);
	const target = nodes.find((node) => node.id === edge.target);
	if (!source || !target) return null;
	const geometry = edgeGeometry(edge, source, target);
	return (
		<g
			className="f01-edge"
			data-edge={edge.id}
			data-source={edge.source}
			data-target={edge.target}
		>
			<path d={geometry.path} markerEnd={`url(#${markerId})`} />
			{edge.label && (
				<text
					x={geometry.label.x}
					y={geometry.label.y}
					dy=".35em"
					textAnchor="middle"
				>
					{edge.label}
				</text>
			)}
		</g>
	);
}
export { F01Edge };
