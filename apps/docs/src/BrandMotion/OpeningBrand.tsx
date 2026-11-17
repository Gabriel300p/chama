import { useEffect, useState } from "react";
import { LogoAnimation } from "./LogoAnimation";
import { useMotionPlayback } from "./useMotionPlayback";

const sessionKey = "chama:brand-opening:v1";
let consumed = false;
function shouldPlay() {
	if (consumed || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
		return false;
	try {
		return sessionStorage.getItem(sessionKey) !== "seen";
	} catch {
		return true;
	}
}
export function OpeningBrand() {
	const [autoplay] = useState(shouldPlay);
	const { progress, reduced } = useMotionPlayback({ duration: 3, autoplay });
	useEffect(() => {
		if (!autoplay || reduced) return;
		consumed = true;
		try {
			sessionStorage.setItem(sessionKey, "seen");
		} catch {
			/* The in-memory marker still prevents route replays. */
		}
	}, [autoplay, reduced]);
	return (
		<a
			className="brand-approved flex min-h-12 w-30 shrink-0 items-center sm:w-33"
			href="/"
			aria-label="Chama — início"
			translate="no"
			data-brand-opening={autoplay && !reduced ? "playing-once" : "static"}
		>
			<span className="block h-10 w-30 sm:w-33">
				<LogoAnimation variant="intro" progress={progress} />
			</span>
		</a>
	);
}
