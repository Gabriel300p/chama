import { expect, it } from "vitest";
import { initialNavigationExpansion, navigationExpansion } from "./expansion";

it("starts closed on home and deep URLs", () => {
	for (const path of ["/", "/engineering/loja", "/components/button"])
		expect(initialNavigationExpansion(path).open.size).toBe(0);
});

it("allows manual exploration without mutating the previous state", () => {
	const initial = initialNavigationExpansion("/product/delivery");
	const opened = navigationExpansion(initial, {
		type: "toggle",
		id: "nav-product",
	});
	expect(opened.open.has("nav-product")).toBe(true);
	expect(initial.open.size).toBe(0);
	expect(
		navigationExpansion(opened, { type: "toggle", id: "nav-product" }).open
			.size,
	).toBe(0);
});

it("a Product to Engineering link closes the previous branch", () => {
	let state = initialNavigationExpansion("/product/delivery");
	for (const id of ["nav-product", "nav-design", "nav-section-components"])
		state = navigationExpansion(state, { type: "toggle", id });
	state = navigationExpansion(state, {
		type: "navigate",
		path: "/engineering/loja",
	});
	expect(state.open).toEqual(new Set(["nav-engineering"]));
});

it("reveals the right nested section and replaces sibling sections", () => {
	let state = navigationExpansion(initialNavigationExpansion("/"), {
		type: "navigate",
		path: "/components/button",
	});
	expect(state.open).toEqual(new Set(["nav-design", "nav-section-components"]));
	state = navigationExpansion(state, {
		type: "navigate",
		path: "/brand/identidade",
	});
	expect(state.open).toEqual(new Set(["nav-design", "nav-section-brand"]));
});

it("same-page navigation preserves manual choices", () => {
	const state = navigationExpansion(
		initialNavigationExpansion("/engineering/loja"),
		{ type: "toggle", id: "nav-product" },
	);
	expect(
		navigationExpansion(state, { type: "navigate", path: state.path }),
	).toBe(state);
});

it("history can reveal the initial URL after another page was visited", () => {
	let state = initialNavigationExpansion("/product/delivery");
	state = navigationExpansion(state, {
		type: "navigate",
		path: "/engineering/loja",
	});
	state = navigationExpansion(state, {
		type: "navigate",
		path: "/product/delivery",
	});
	expect(state.open).toEqual(new Set(["nav-product"]));
});

it("backlog details use Product; home and unknown URLs clear the branch", () => {
	const state = navigationExpansion(initialNavigationExpansion("/"), {
		type: "navigate",
		path: "/product/backlog/chat-com-ia",
	});
	expect(state.open).toEqual(new Set(["nav-product"]));
	for (const path of ["/", "/unknown"])
		expect(
			navigationExpansion(state, { type: "navigate", path }).open.size,
		).toBe(0);
});

it("search explicitly reveals the current branch even on the same page", () => {
	const state = initialNavigationExpansion("/engineering/central");
	expect(
		navigationExpansion(state, { type: "reveal", path: state.path }).open,
	).toEqual(new Set(["nav-engineering"]));
	expect(state.open.size).toBe(0);
});
