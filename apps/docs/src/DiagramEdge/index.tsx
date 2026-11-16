import type {
	DiagramEdge as DiagramEdgeData,
	DiagramNode,
} from "../content/diagram-types";
import { edgeGeometry } from "./geometry";

function DiagramEdge({
	edge,
	nodes,
	markerId,
}: {
	edge: DiagramEdgeData;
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
			<path
				d={geometry.path}
				markerEnd={edge.endArrow === false ? undefined : `url(#${markerId})`}
				strokeDasharray={edge.dashed ? "6 5" : undefined}
			/>
			{edge.label && (
				<text
					x={geometry.label.x}
					y={geometry.label.y}
					dy={edge.labelAbove ? "-0.6em" : ".35em"}
					textAnchor="middle"
				>
					{edge.label}
				</text>
			)}
		</g>
	);
}
export { DiagramEdge };
