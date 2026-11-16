interface DiagramPoint {
	x: number;
	y: number;
}
interface DiagramBox extends DiagramPoint {
	width: number;
	height: number;
}
interface DiagramNode extends DiagramBox {
	id: string;
	lane: string;
	kind: "action" | "decision" | "event" | "subprocess" | "continuation";
	tone: string;
	end: boolean;
	label: string;
	labelBox: DiagramBox | null;
}
interface DiagramEdge {
	id: string;
	source: string;
	target: string;
	label: string;
	exit: DiagramPoint;
	entry: DiagramPoint;
	points: DiagramPoint[];
}
interface DiagramSheet {
	id: string;
	title: string;
	description: string;
	entry: string;
	source: string;
	sha256: string;
	bounds: DiagramBox;
	lanes: (DiagramBox & {
		id: string;
		label: string;
		description: string;
		headerWidth: number;
	})[];
	nodes: DiagramNode[];
	edges: DiagramEdge[];
	references: (DiagramBox & { id: string; label: string })[];
	annotations: { id: string; title: string; body: string }[];
}
interface DiagramExplanation {
	detail: string;
	rationale?: string;
	rules?: string[];
	continuation?: { sheet: string; node: string; label: string };
}
export type {
	DiagramPoint,
	DiagramBox,
	DiagramNode,
	DiagramEdge,
	DiagramSheet,
	DiagramExplanation,
};
