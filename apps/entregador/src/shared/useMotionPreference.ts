import { useSyncExternalStore } from "react";

const preference = "(prefers-reduced-motion: reduce)";
const snapshot = () => window.matchMedia(preference).matches;
const serverSnapshot = () => false;
function subscribe(change: () => void) {
	const query = window.matchMedia(preference);
	query.addEventListener("change", change);
	return () => query.removeEventListener("change", change);
}
export function useMotionPreference() {
	return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
