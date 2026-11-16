import { useCallback, useState, useSyncExternalStore } from "react";

// Keep the query aligned with Tailwind's md breakpoint. Subscribe to actual viewport changes.
function useDesktopLayout() {
	const [media] = useState(() =>
		typeof window === "undefined"
			? undefined
			: window.matchMedia("(min-width: 768px)"),
	);
	const subscribe = useCallback(
		(onChange: () => void) => {
			media?.addEventListener("change", onChange);
			return () => media?.removeEventListener("change", onChange);
		},
		[media],
	);
	return useSyncExternalStore(
		subscribe,
		() => media?.matches ?? true,
		() => true,
	);
}
export { useDesktopLayout };
