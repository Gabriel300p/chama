import { useEffect, useState } from "react";

function useOperationClock(updatedAt: number) {
	const [tick, setTick] = useState(Date.now);
	useEffect(() => {
		const refresh = () => setTick(Date.now());
		const timer = window.setInterval(refresh, 30_000);
		document.addEventListener("visibilitychange", refresh);
		return () => {
			window.clearInterval(timer);
			document.removeEventListener("visibilitychange", refresh);
		};
	}, []);
	// New SSE snapshots become visible immediately between clock ticks.
	return new Date(Math.max(tick, updatedAt));
}
export { useOperationClock };
