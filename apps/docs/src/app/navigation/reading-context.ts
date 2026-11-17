import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
	backlogRouteAt,
} from "../../shared/content/backlog-routes";
import { PagesByPath, ReadingOrder, ReadingPosition } from "./navigation";

const backlogPositions = new Map(
	BacklogRoutes.map((route, index) => [route.id, index]),
);
/** Select metadata only. Focusing the document and rendering links belong to the shell. */
export function readingContext(path: string) {
	const current = PagesByPath.get(path);
	const detail = backlogRouteAt(path);
	const parent = PagesByPath.get(BACKLOG_PATH);
	if (!parent) throw new Error("Metadados do backlog ausentes");
	if (detail) {
		const index = backlogPositions.get(detail.id) ?? -1;
		const before = BacklogRoutes[index - 1],
			after = BacklogRoutes[index + 1];
		return {
			current,
			detail,
			parent,
			before: before
				? { path: backlogHref(before.id), label: before.label }
				: parent,
			after: after
				? { path: backlogHref(after.id), label: after.label }
				: parent,
		};
	}
	const position = ReadingPosition.get(path);
	return {
		current,
		detail,
		parent,
		before: position === undefined ? undefined : ReadingOrder[position - 1],
		after: position === undefined ? undefined : ReadingOrder[position + 1],
	};
}
export type ReadingContext = ReturnType<typeof readingContext>;
