import { vi } from "vitest";

// Layout APIs required by the original cmdk/Radix components in jsdom.
globalThis.ResizeObserver = class implements ResizeObserver {
	observe() {}
	unobserve() {}
	disconnect() {}
};
HTMLElement.prototype.scrollIntoView = vi.fn();
Object.defineProperty(window, "matchMedia", {
	writable: true,
	value: (query: string) => ({
		matches: query.includes("prefers-reduced-motion"),
		media: query,
		onchange: null,
		addListener() {},
		removeListener() {},
		addEventListener() {},
		removeEventListener() {},
		dispatchEvent: () => true,
	}),
});
