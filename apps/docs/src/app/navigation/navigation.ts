import {
	BACKLOG_PATH,
	BacklogRoutes,
} from "../../shared/content/backlog-routes";
import {
	type GroupId,
	type PageDefinition,
	PageGroups,
	PageRegistry,
	PageSections,
	type SectionId,
} from "./page-registry";

export { SOURCE } from "../../shared/content/source";

export interface NavigationItem {
	id: string;
	group: string;
	groupId?: GroupId;
	label: string;
	path: string;
	section?: string;
	sectionId?: SectionId;
}
export interface NavigationSection {
	id: SectionId;
	label: string;
	items: NavigationItem[];
}
export interface NavigationGroup {
	id: GroupId;
	label: string;
	items: NavigationItem[];
	sections: NavigationSection[];
}
const groupsById = new Map(PageGroups.map((group) => [group.id, group]));
const sectionsById = new Map(
	PageSections.map((section) => [section.id, section]),
);
const productGroup = groupsById.get("product");
if (!productGroup) throw new Error("Grupo do produto ausente");
function metadata(page: PageDefinition): NavigationItem {
	return {
		id: page.id,
		path: page.path,
		label: page.label,
		groupId: page.groupId,
		group: page.groupId
			? (groupsById.get(page.groupId)?.label ?? "")
			: "Início",
		sectionId: page.sectionId,
		section: page.sectionId
			? sectionsById.get(page.sectionId)?.label
			: undefined,
	};
}
const allPages = PageRegistry.map(metadata);
export const Navigation = allPages.filter(
	(_, index) => PageRegistry[index].inMenu !== false,
);
export const Groups = PageGroups.map((group) => group.label);
export const ReadingOrder = allPages.filter(
	(_, index) =>
		PageRegistry[index].inMenu !== false &&
		PageRegistry[index].inReading !== false,
);
export const PageNavigation: NavigationItem[] = [
	...allPages,
	...BacklogRoutes.map((item) => ({
		id: `backlog-${item.id}`,
		groupId: "product" as const,
		group: productGroup.label,
		label: item.label,
		path: `${BACKLOG_PATH}/${item.slug}`,
	})),
];
export const PagesByPath: ReadonlyMap<string, NavigationItem> = new Map(
	PageNavigation.map((page) => [page.path, page]),
);
export const ReadingPosition: ReadonlyMap<string, number> = new Map(
	ReadingOrder.map((page, index) => [page.path, index]),
);

/** Materialize the editorial tree once; presentation never scans the full catalog. */
function buildMenu(): NavigationGroup[] {
	const groups = new Map<GroupId, NavigationGroup>(
		PageGroups.map((group) => [
			group.id,
			{ ...group, items: [], sections: [] },
		]),
	);
	const sections = new Map<SectionId, NavigationSection>();
	for (const page of Navigation) {
		if (!page.groupId) continue;
		const group = groups.get(page.groupId);
		if (!group) continue;
		if (!page.sectionId) {
			group.items.push(page);
			continue;
		}
		let section = sections.get(page.sectionId);
		if (!section) {
			const definition = sectionsById.get(page.sectionId);
			if (!definition) throw new Error(`Seção ausente: ${page.sectionId}`);
			section = { ...definition, items: [] };
			sections.set(section.id, section);
			group.sections.push(section);
		}
		section.items.push(page);
	}
	return [...groups.values()];
}
export const MenuGroups = buildMenu();
