import { useSyncExternalStore } from "react";

const mobileLayout = "(max-width: 640px)";
const snapshot = () =>
	/Android|iPhone|iPad|iPod/.test(navigator.userAgent) ||
	(navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
	window.matchMedia(mobileLayout).matches;
function subscribe(change: () => void) {
	const media = window.matchMedia(mobileLayout);
	media.addEventListener("change", change);
	return () => media.removeEventListener("change", change);
}
export function useMobileDevice() {
	return useSyncExternalStore(subscribe, snapshot, () => false);
}
