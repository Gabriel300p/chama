import { useEffect, useRef, useState } from "react";

type Snapshot = {
	contactsAt: number;
	settingsAt: number;
	success: boolean;
	fetching: boolean;
};
type ResumeState = {
	phase: "hidden" | "refreshing";
	baseline: Snapshot;
} | null;

/** A foreground transition needs fresh reads, regardless of elapsed time. */
export function useResumeRefresh(snapshot: Snapshot & { refresh: () => void }) {
	const latest = useRef(snapshot);
	latest.current = snapshot;
	const [state, setState] = useState<ResumeState>(null);
	useEffect(() => {
		let hidden = document.visibilityState === "hidden";
		const hide = () => {
			hidden = true;
			setState({ phase: "hidden", baseline: latest.current });
		};
		const resume = (persisted = false) => {
			if (document.visibilityState === "hidden" || (!hidden && !persisted))
				return;
			hidden = false;
			setState({ phase: "refreshing", baseline: latest.current });
			latest.current.refresh();
		};
		const visibility = () =>
			document.visibilityState === "hidden" ? hide() : resume();
		const pageShow = (event: PageTransitionEvent) => resume(event.persisted);
		if (hidden) hide();
		document.addEventListener("visibilitychange", visibility);
		window.addEventListener("pagehide", hide);
		window.addEventListener("pageshow", pageShow);
		return () => {
			document.removeEventListener("visibilitychange", visibility);
			window.removeEventListener("pagehide", hide);
			window.removeEventListener("pageshow", pageShow);
		};
	}, []);
	const fresh =
		state?.phase === "refreshing" &&
		snapshot.success &&
		!snapshot.fetching &&
		snapshot.contactsAt !== state.baseline.contactsAt &&
		snapshot.settingsAt !== state.baseline.settingsAt;
	useEffect(() => {
		if (fresh) setState(null);
	}, [fresh]);
	return {
		resuming: state !== null && !fresh,
		refreshing: state?.phase === "refreshing" && !fresh,
	};
}
