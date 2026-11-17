import { useEffect, useState } from "react";

function useMinuteClock() {
	const [now, setNow] = useState(Date.now);
	useEffect(() => {
		const refresh = () => setNow(Date.now());
		const interval = window.setInterval(refresh, 60000);
		document.addEventListener("visibilitychange", refresh);
		return () => {
			window.clearInterval(interval);
			document.removeEventListener("visibilitychange", refresh);
		};
	}, []);
	return now;
}

export { useMinuteClock };
