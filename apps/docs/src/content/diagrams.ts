import type { DiagramSheet } from "./diagram-types";
import generated from "./diagrams.generated.json";

const DiagramSheets = generated.sheets as DiagramSheet[];
function sheetsFor(...ids: string[]) {
	return ids.map((id) => {
		const sheet = DiagramSheets.find((item) => item.id === id);
		if (!sheet) throw new Error(`Diagrama ausente: ${id}`);
		return sheet;
	});
}
function endpointLabel(sheet: DiagramSheet, id: string) {
	const node = sheet.nodes.find((item) => item.id === id);
	if (!node) return id;
	if (node.label) return node.label.replaceAll("\n", " ");
	const actor = sheet.nodes.find(
		(item) =>
			item.label &&
			item.kind === "action" &&
			Math.abs(item.x + item.width / 2 - node.x) < 2,
	);
	return actor?.label ?? id;
}
export { DiagramSheets, sheetsFor, endpointLabel };
