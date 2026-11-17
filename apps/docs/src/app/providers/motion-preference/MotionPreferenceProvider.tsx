import { MotionConfig } from "framer-motion";
import { type ReactNode, useSyncExternalStore } from "react";
import { MotionPreferenceContext } from "./context";

let media: MediaQueryList | undefined;
function getMedia() {
	if (!media) media = window.matchMedia("(prefers-reduced-motion: reduce)");
	return media;
}
function subscribe(listener: () => void) {
	const query = getMedia();
	query.addEventListener("change", listener);
	return () => query.removeEventListener("change", listener);
}
const getSnapshot = () => getMedia().matches;

/** One live browser subscription for every route, including isolated examples. */
export function MotionPreferenceProvider({
	children,
}: {
	children: ReactNode;
}) {
	const reduced = useSyncExternalStore(subscribe, getSnapshot);
	return (
		<MotionPreferenceContext value={reduced}>
			<MotionConfig reducedMotion={reduced ? "always" : "never"}>
				{children}
			</MotionConfig>
		</MotionPreferenceContext>
	);
}
