// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { HttpContactService } from "./http-contact-service";

class Source extends EventTarget {
	static instances: Source[] = [];
	readyState = 1;
	closed = false;
	constructor() {
		super();
		Source.instances.push(this);
	}
	close() {
		this.closed = true;
	}
}
afterEach(() => {
	vi.unstubAllGlobals();
	Source.instances = [];
});
it("substitui SSE aparentemente aberto após suspensão e restauração do Chrome", () => {
	vi.stubGlobal("EventSource", Source);
	const events: unknown[] = [];
	const stop = new HttpContactService().subscribe((event) =>
		events.push(event),
	);
	const first = Source.instances[0];
	Object.defineProperty(document, "visibilityState", {
		configurable: true,
		value: "hidden",
	});
	document.dispatchEvent(new Event("visibilitychange"));
	Object.defineProperty(document, "visibilityState", {
		configurable: true,
		value: "visible",
	});
	document.dispatchEvent(new Event("visibilitychange"));
	expect(first.closed).toBe(true);
	expect(Source.instances).toHaveLength(2);
	expect(events).toContainEqual({ type: "changed" });
	window.dispatchEvent(
		new PageTransitionEvent("pageshow", { persisted: true }),
	);
	expect(Source.instances[1].closed).toBe(true);
	expect(Source.instances).toHaveLength(3);
	stop();
	window.dispatchEvent(
		new PageTransitionEvent("pageshow", { persisted: true }),
	);
	expect(Source.instances).toHaveLength(3);
});
