export interface InstallPromptEvent extends Event {
	prompt(): Promise<void>;
	readonly userChoice: Promise<{
		outcome: "accepted" | "dismissed";
		platform: string;
	}>;
}

declare global {
	interface WindowEventMap {
		beforeinstallprompt: InstallPromptEvent;
	}
}

const initial = { installed: false, busy: false, canPrompt: false };

/** One deferred event shared by every install action, as in the B-Boss runtime. */
export function createPwaInstaller(target: Window) {
	let deferred: InstallPromptEvent | null = null;
	let knownInstalled = false;
	let busy = false;
	let snapshot = initial;
	let teardown: (() => void) | null = null;
	const listeners = new Set<() => void>();
	const standalone = () =>
		target.matchMedia("(display-mode: standalone)").matches ||
		(target.navigator as Navigator & { standalone?: boolean }).standalone ===
			true;
	const publish = () => {
		const next = {
			installed: knownInstalled || standalone(),
			busy,
			canPrompt: !!deferred,
		};
		if (
			next.installed === snapshot.installed &&
			next.busy === snapshot.busy &&
			next.canPrompt === snapshot.canPrompt
		)
			return;
		snapshot = next;
		for (const listener of listeners) listener();
	};
	return {
		subscribe(listener: () => void) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		getSnapshot: () => snapshot,
		getServerSnapshot: () => initial,
		start() {
			if (teardown) return teardown;
			const media = target.matchMedia("(display-mode: standalone)");
			const capture = (event: InstallPromptEvent) => {
				if (standalone()) return;
				event.preventDefault();
				knownInstalled = false;
				deferred = event;
				publish();
			};
			const installed = () => {
				knownInstalled = true;
				deferred = null;
				publish();
			};
			const modeChanged = () => {
				if (standalone()) deferred = null;
				publish();
			};
			target.addEventListener("beforeinstallprompt", capture);
			target.addEventListener("appinstalled", installed);
			media.addEventListener("change", modeChanged);
			publish();
			teardown = () => {
				target.removeEventListener("beforeinstallprompt", capture);
				target.removeEventListener("appinstalled", installed);
				media.removeEventListener("change", modeChanged);
				deferred = null;
				teardown = null;
				publish();
			};
			return teardown;
		},
		async prompt(): Promise<"accepted" | "dismissed" | "unavailable" | "busy"> {
			if (busy) return "busy";
			if (!deferred || knownInstalled || standalone()) return "unavailable";
			const event = deferred;
			// The event is single-use. Consume it before awaiting to prevent two callers.
			deferred = null;
			busy = true;
			publish();
			try {
				// Must stay in the user's click, before the first await.
				await event.prompt();
				return (await event.userChoice).outcome;
			} catch {
				return "unavailable";
			} finally {
				busy = false;
				publish();
			}
		},
	};
}

export const pwaInstaller = createPwaInstaller(window);
