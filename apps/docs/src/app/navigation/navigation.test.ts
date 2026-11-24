import { expect, it } from "vitest";
import baseline from "../../../../../docs/evidence/chama-central-review/baseline-navigation.json";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
} from "../../shared/content/backlog-routes";
import { LibraryEntries } from "../pages/LibraryPage/catalog";
import { ComponentEntries } from "./component-registry";
import {
	MenuGroups,
	Navigation,
	PagesByPath,
	ReadingOrder,
} from "./navigation";
import { PageGroups, PageRegistry, PageSections } from "./page-registry";
import { readingContext } from "./reading-context";

it("separates Brand and Design system with direct chapter links and no usage catalog", () => {
	for (const page of baseline) {
		if (page.path === "/patterns/operational-support") {
			expect(PagesByPath.has(page.path)).toBe(false);
			continue;
		}
		if (
			page.path.startsWith("/foundations") ||
			page.path.startsWith("/components") ||
			page.path.startsWith("/brand") ||
			page.path === "/design/evolution/entregador"
		)
			continue;
		expect(PagesByPath.get(page.path)).toMatchObject(page);
	}
	const brand = MenuGroups.find((group) => group.id === "brand");
	const system = MenuGroups.find((group) => group.id === "design");
	expect(brand?.label).toBe("Marca");
	expect(system?.label).toBe("Design system");
	expect(brand?.sections).toEqual([]);
	expect(system?.sections).toEqual([]);
	expect(system?.items.map((page) => page.path)).toEqual([
		"/foundations",
		"/foundations/colors",
		"/foundations/typography",
		"/foundations/layout",
		"/foundations/iconography",
		"/foundations/interaction",
	]);
	expect(
		brand?.items.every(
			(page) =>
				page.path.startsWith("/brand") ||
				page.path === "/design/creative-process",
		),
	).toBe(true);
	expect(PagesByPath.has("/components")).toBe(false);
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
	expect(PagesByPath.has("/design/creative-process")).toBe(true);
	expect(PagesByPath.has("/engineering/central")).toBe(true);
});

it("keeps planned support in B04 instead of the current experience menu", () => {
	expect(
		Navigation.some((page) => page.path === "/patterns/operational-support"),
	).toBe(false);
	expect(PagesByPath.get("/product/backlog/apoio-operacional")?.group).toBe(
		"Produto",
	);
});

it("groups preparation and construction evidence under presentation without changing the case reading order", () => {
	const presentation = MenuGroups.find((group) => group.id === "presentation");
	expect(presentation?.items.map((page) => page.path)).toEqual([
		"/apresentacao",
		"/apresentacao/primeira-versao",
		"/preparacao-wefit",
		"/apresentacao/processo",
	]);
	for (const path of [
		"/apresentacao",
		"/apresentacao/primeira-versao",
		"/preparacao-wefit",
		"/apresentacao/processo",
	]) {
		expect(PagesByPath.get(path)?.group).toBe("Apresentação");
		expect(ReadingOrder.some((page) => page.path === path)).toBe(false);
	}
});
