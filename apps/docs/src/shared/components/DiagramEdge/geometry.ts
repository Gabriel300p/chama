import type {
	DiagramEdge,
	DiagramNode,
	DiagramPoint,
} from "../../content/diagram-types";

function anchor(node: DiagramNode, relative: DiagramPoint) {
	let dx = relative.x - 0.5;
	let dy = relative.y - 0.5;
	if (node.kind === "decision") {
		const scale = 0.5 / (Math.abs(dx) + Math.abs(dy));
		dx *= scale;
		dy *= scale;
	}
	return {
		x: node.x + (0.5 + dx) * node.width,
		y: node.y + (0.5 + dy) * node.height,
	};
}
function edgeGeometry(
	edge: DiagramEdge,
	source: DiagramNode,
	target: DiagramNode,
) {
	const start = anchor(source, edge.exit);
	const end = anchor(target, edge.entry);
	const points = [start];
	const sourceVertical = edge.exit.y === 0 || edge.exit.y === 1;
	for (const next of [...edge.points, end]) {
		const previous = points[points.length - 1];
		if (previous.x !== next.x && previous.y !== next.y) {
			const vertical =
				points.length === 1
					? sourceVertical
					: edge.entry.y === 0 || edge.entry.y === 1;
			points.push(
				vertical ? { x: previous.x, y: next.y } : { x: next.x, y: previous.y },
			);
		}
		points.push(next);
	}
	const segments = points.slice(1).map((point, i) => ({
		from: points[i],
		to: point,
		length: Math.hypot(point.x - points[i].x, point.y - points[i].y),
	}));
	const longest = segments.reduce((best, segment) =>
		segment.length > best.length ? segment : best,
	);
	return {
		path: points
			.map((point, i) => `${i === 0 ? "M" : "L"} ${point.x} ${point.y}`)
			.join(" "),
		label: {
			x: (longest.from.x + longest.to.x) / 2,
			y: (longest.from.y + longest.to.y) / 2,
		},
	};
}
export { edgeGeometry };
