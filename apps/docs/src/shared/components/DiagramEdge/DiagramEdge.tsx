import type {
	DiagramEdge as DiagramEdgeData,
	DiagramNode,
} from "../../content/diagram-types";
import { edgeGeometry } from "./geometry";

function DiagramEdge({
	edge,
	source,
	target,
	markerId,
}: {
	edge: DiagramEdgeData;
	source: DiagramNode | undefined;
	target: DiagramNode | undefined;
	markerId: string;
}) {
	if (!source || !target) return null;
	const geometry = edgeGeometry(edge, source, target);
	return (
		<g
			className={
				"f01-edge [&_path]:fill-[none] [&_path]:stroke-(--f01-edge) [&_path]:stroke-[1.7] [&_text]:text-size-sm [&_text]:stroke-(--f01-lane) [&_text]:stroke-[7px] [&_text]:[stroke-linejoin:round]"
			}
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
