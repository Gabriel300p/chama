// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createPwaInstaller, type InstallPromptEvent } from "./installer";

let standalone = false;
let media: EventTarget;
let installer: ReturnType<typeof createPwaInstaller>;
let stop: () => void;
function offer(
	outcome: "accepted" | "dismissed" = "dismissed",
	choice?: InstallPromptEvent["userChoice"],
) {
	const event = Object.assign(
		new Event("beforeinstallprompt", { cancelable: true }),
		{
			prompt: vi.fn(async () => {}),
			userChoice: choice ?? Promise.resolve({ outcome, platform: "web" }),
		},
	);
	window.dispatchEvent(event);
	return event;
}
beforeEach(() => {
	standalone = false;
	media = new EventTarget();
	Object.defineProperty(media, "matches", { get: () => standalone });
	vi.stubGlobal(
		"matchMedia",
		vi.fn(() => media),
	);
	installer = createPwaInstaller(window);
	stop = installer.start();
});
afterEach(() => {
	stop();
	vi.unstubAllGlobals();
	Reflect.deleteProperty(navigator, "standalone");
});

it("captures before a drawer mounts and calls the native prompt synchronously from the action", async () => {
	const event = offer();
	expect(event.defaultPrevented).toBe(true);
	expect(installer.getSnapshot().canPrompt).toBe(true);
	const request = installer.prompt();
	expect(event.prompt).toHaveBeenCalledTimes(1);
	expect(await request).toBe("dismissed");
	expect(await installer.prompt()).toBe("unavailable");
});
it("does not let two actions consume the same event or claim installation before appinstalled", async () => {
	let decide!: (value: { outcome: "accepted"; platform: string }) => void;
	const choice = new Promise<{ outcome: "accepted"; platform: string }>(
		(resolve) => {
			decide = resolve;
		},
	);
	const event = offer("accepted", choice);
	const first = installer.prompt();
	expect(installer.getSnapshot()).toMatchObject({
		busy: true,
		canPrompt: false,
	});
	expect(await installer.prompt()).toBe("busy");
	decide({ outcome: "accepted", platform: "web" });
	expect(await first).toBe("accepted");
	expect(event.prompt).toHaveBeenCalledTimes(1);
	expect(installer.getSnapshot().installed).toBe(false);
	window.dispatchEvent(new Event("appinstalled"));
	expect(installer.getSnapshot()).toMatchObject({
		installed: true,
		busy: false,
		canPrompt: false,
	});
});
it("accepts a fresh browser event after dismissal instead of reusing the consumed one", async () => {
	const first = offer();
	await installer.prompt();
	const next = offer();
	await installer.prompt();
	expect(first.prompt).toHaveBeenCalledTimes(1);
	expect(next.prompt).toHaveBeenCalledTimes(1);
});
it("consumes rejected native prompts and leaves the manual installation path available", async () => {
	const event = offer();
	event.prompt.mockRejectedValueOnce(new Error("Unavailable"));
	expect(await installer.prompt()).toBe("unavailable");
	expect(installer.getSnapshot()).toMatchObject({
		busy: false,
		canPrompt: false,
		installed: false,
	});
});
it("hides install actions on standalone display and clears deferred events after a mode change", () => {
	offer();
	standalone = true;
	media.dispatchEvent(new Event("change"));
	expect(installer.getSnapshot()).toMatchObject({
		installed: true,
		canPrompt: false,
	});
	const event = offer();
	expect(event.defaultPrevented).toBe(false);
});
it("recognizes the iPhone home-screen runtime", () => {
	Object.defineProperty(navigator, "standalone", {
		configurable: true,
		value: true,
	});
	stop();
	stop = installer.start();
	expect(installer.getSnapshot().installed).toBe(true);
	expect(offer().defaultPrevented).toBe(false);
});
it("registers a single capture and removes it cleanly", () => {
	expect(installer.start()).toBe(stop);
	stop();
	expect(offer().defaultPrevented).toBe(false);
	expect(installer.getSnapshot().canPrompt).toBe(false);
});
