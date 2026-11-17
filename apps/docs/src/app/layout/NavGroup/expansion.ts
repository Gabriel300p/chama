import { PagesByPath } from "../../navigation/navigation";

export interface NavigationExpansion {
	path: string;
	open: ReadonlySet<string>;
}
type ExpansionAction =
	| { type: "toggle"; id: string }
	| { type: "navigate" | "reveal"; path: string };

export function initialNavigationExpansion(path: string): NavigationExpansion {
	return { path, open: new Set() };
}

/** A completed page change reveals only its branch; initial loads remain closed. */
export function navigationExpansion(
	state: NavigationExpansion,
	action: ExpansionAction,
): NavigationExpansion {
	if (action.type === "toggle") {
		const open = new Set(state.open);
		if (open.has(action.id)) open.delete(action.id);
		else open.add(action.id);
		return { ...state, open };
	}
	if (action.type === "navigate" && state.path === action.path) return state;
	const page = PagesByPath.get(action.path);
	const open = new Set<string>();
	if (page?.groupId) open.add(`nav-${page.groupId}`);
	if (page?.sectionId) open.add(`nav-section-${page.sectionId}`);
	return { path: action.path, open };
}
