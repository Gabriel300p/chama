import { useAnimationFrame, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "./useMotionPreference";

export function useMotionPlayback({
	duration,
	loop = false,
	autoplay = true,
	active = true,
}: {
	duration: number;
	loop?: boolean;
	autoplay?: boolean;
	active?: boolean;
}) {
	const reduced = useMotionPreference();
	const progress = useMotionValue(autoplay && !reduced ? 0 : 1);
	const [playing, setPlaying] = useState(autoplay && !reduced);
	// Synchronize the external accessibility preference, including changes while mounted.
	useEffect(() => {
		if (reduced) {
			setPlaying(false);
			progress.set(1);
		}
	}, [reduced, progress]);
	const manual = useRef(false);
	useAnimationFrame((_, delta) => {
		if (!playing || !active || document.hidden || (reduced && !manual.current))
			return;
		const next = progress.get() + Math.min(delta, 64) / (duration * 1000);
		if (next >= 1) {
			progress.set(loop ? next % 1 : 1);
			if (!loop) setPlaying(false);
		} else progress.set(next);
	});
	function toggle() {
		manual.current = true;
		if (!playing && progress.get() >= 1) progress.set(0);
		setPlaying(!playing);
	}
	function restart() {
		manual.current = true;
		progress.set(0);
		setPlaying(true);
	}
	return { progress, playing, reduced, toggle, restart };
}
