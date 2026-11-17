import { expect, it } from "vitest";
import { indexDiagram } from "./diagram-model";
import { DiagramSheets } from "./diagrams";

it("preserves endpoints and eligible outgoing connections of all archived sheets", () => {
	for (const sheet of DiagramSheets) {
		const model = indexDiagram(sheet);
		expect(model.nodesById.size).toBe(sheet.nodes.length);
		for (const edge of sheet.edges) {
			expect(model.nodesById.get(edge.source)).toEqual(
				sheet.nodes.find((node) => node.id === edge.source),
			);
			expect(model.nodesById.get(edge.target)).toEqual(
				sheet.nodes.find((node) => node.id === edge.target),
			);
		}
		for (const node of sheet.nodes) {
			const expected = sheet.edges.filter(
				(edge) =>
					edge.source === node.id &&
					edge.endArrow !== false &&
					sheet.nodes.some(
						(target) => target.id === edge.target && Boolean(target.label),
					),
			);
			expect(model.outgoingBySource.get(node.id) ?? []).toEqual(expected);
		}
	}
});
it("does not offer lifelines or missing endpoints as selectable outgoing branches", () => {
	const base = DiagramSheets[0],
		edge = base.edges[0];
	const model = indexDiagram({
		...base,
		edges: [
			{ ...edge, id: "missing", target: "absent" },
			{ ...edge, id: "lifeline", endArrow: false },
		],
	});
	expect([...model.outgoingBySource.values()].flat()).toEqual([]);
});
