import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(listener: () => void) {
	const media = window.matchMedia(query);
	media.addEventListener("change", listener);
	return () => media.removeEventListener("change", listener);
}
const getSnapshot = () => window.matchMedia(query).matches;
// The installed Motion hook captures the initial preference only. Subscribe to
// matchMedia here so a system preference change also stops mounted animations.
export function useMotionPreference() {
	return useSyncExternalStore(subscribe, getSnapshot);
}
