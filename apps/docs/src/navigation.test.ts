import { expect, it } from "vitest";
import baseline from "../../../docs/evidence/chama-central-review/baseline-navigation.json";
import { ComponentEntries } from "./component-registry";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
} from "./content/backlog-routes";
import { LibraryEntries } from "./LibraryPage/catalog";
import {
	MenuGroups,
	Navigation,
	PagesByPath,
	ReadingOrder,
} from "./navigation";
import { PageGroups, PageRegistry, PageSections } from "./page-registry";
import { readingContext } from "./reading-context";

it("preserves navigation outside foundations and replaces the component catalog with the curated applications", () => {
	for (const page of baseline) {
		if (
			page.path.startsWith("/foundations") ||
			page.path.startsWith("/components")
		)
			continue;
		expect(PagesByPath.get(page.path)).toMatchObject(page);
	}
	expect(PagesByPath.get("/foundations/iconography")?.sectionId).toBe(
		"foundations",
	);
	expect(PagesByPath.get("/components")?.label).toBe(
		"Três momentos do contato",
	);
	expect(
		Navigation.filter((page) => page.sectionId === "components").map(
			(page) => page.path,
		),
	).toEqual(["/components"]);
	expect(new Set(PageRegistry.map((page) => page.id)).size).toBe(
		PageRegistry.length,
	);
	expect(new Set(PageRegistry.map((page) => page.path)).size).toBe(
		PageRegistry.length,
	);
});

it("every page belongs to declared groups and sections; the tree covers all menu leaves once", () => {
	const groups = new Set<string>(PageGroups.map((group) => group.id)),
		sections = new Set<string>(PageSections.map((section) => section.id));
	for (const page of PageRegistry) {
		if (page.groupId) expect(groups.has(page.groupId)).toBe(true);
		if (page.sectionId) expect(sections.has(page.sectionId)).toBe(true);
	}
	const leaves = MenuGroups.flatMap((group) => [
		...group.items,
		...group.sections.flatMap((section) => section.items),
	]);
	expect(new Set(leaves.map((page) => page.path)).size).toBe(leaves.length);
	expect(leaves.length).toBe(Navigation.length - 1);
	expect(ComponentEntries.length).toBe(24);
	const library = ComponentEntries.filter(
		(entry) => entry.view === "LibraryPage",
	);
	expect(Object.keys(LibraryEntries).length).toBe(library.length);
	for (const entry of library) expect(LibraryEntries[entry.path]).toBeDefined();
	for (const entry of ComponentEntries) {
		expect(Navigation.some((page) => page.path === entry.path)).toBe(false);
		expect(PageRegistry.some((page) => page.path === entry.path)).toBe(false);
	}
});
it("resolves sequential reading, all 15 backlog neighbors and unknown URLs", () => {
	for (const [index, page] of ReadingOrder.entries()) {
		if (page.path === BACKLOG_PATH) continue;
		expect(readingContext(page.path).before).toEqual(ReadingOrder[index - 1]);
		expect(readingContext(page.path).after).toEqual(ReadingOrder[index + 1]);
	}
	for (const [index, route] of BacklogRoutes.entries()) {
		const context = readingContext(backlogHref(route.id));
		expect(context.current?.group).toBe("Produto");
		expect(context.before?.path).toBe(
			index === 0 ? BACKLOG_PATH : backlogHref(BacklogRoutes[index - 1].id),
		);
		expect(context.after?.path).toBe(
			index === BacklogRoutes.length - 1
				? BACKLOG_PATH
				: backlogHref(BacklogRoutes[index + 1].id),
		);
	}
	expect(readingContext("/inexistente").current).toBeUndefined();
	expect(readingContext("/inexistente").before).toBeUndefined();
	expect(PagesByPath.has("/brand/movimento")).toBe(true);
});
