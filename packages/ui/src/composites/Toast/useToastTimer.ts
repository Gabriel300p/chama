import { useEffect, useRef } from "react";

/** Own one clock, including cleanup when a toast is evicted or its provider unmounts. */
function useToastTimer(duration: number, paused: boolean, dismiss: () => void) {
	const remaining = useRef(duration);
	useEffect(() => {
		if (paused || duration <= 0 || !Number.isFinite(duration)) return;
		const startedAt = Date.now();
		const timer = window.setTimeout(dismiss, remaining.current);
		return () => {
			window.clearTimeout(timer);
			remaining.current = Math.max(
				0,
				remaining.current - (Date.now() - startedAt),
			);
		};
	}, [duration, paused, dismiss]);
}
export { useToastTimer };
