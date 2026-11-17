import { useContactRuntime } from "@chama/data";
import { useEffect, useState } from "react";

function useOperationClock(updatedAt: number) {
	const { service } = useContactRuntime();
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
	// HTTP runtimes use service time so a local clock cannot hide accepted contacts.
	// Explicit local scenarios retain the original clock and snapshot behavior.
	return new Date(service.now ? service.now() : Math.max(tick, updatedAt));
}
export { useOperationClock };
