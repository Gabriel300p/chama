import type { DiagramEdge, DiagramNode, DiagramSheet } from "./diagram-types";
/** Pure, per-sheet index. Preserve the existing fallback for absent graph endpoints. */
export function indexDiagram(sheet: DiagramSheet) {
	const nodesById: ReadonlyMap<string, DiagramNode> = new Map(
		sheet.nodes.map((node) => [node.id, node]),
	);
	const lanesById = new Map(sheet.lanes.map((lane) => [lane.id, lane]));
	const outgoingBySource = new Map<string, DiagramEdge[]>();
	for (const edge of sheet.edges) {
		if (edge.endArrow === false || !nodesById.get(edge.target)?.label) continue;
		const outgoing = outgoingBySource.get(edge.source) ?? [];
		outgoing.push(edge);
		outgoingBySource.set(edge.source, outgoing);
	}
	return { nodesById, lanesById, outgoingBySource };
}
export type DiagramModel = ReturnType<typeof indexDiagram>;
