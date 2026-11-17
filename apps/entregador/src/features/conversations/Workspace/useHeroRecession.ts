import { type RefObject, useEffect } from "react";
export function useHeroRecession({
	mainRef,
	heroRef,
	queueRef,
	backRef,
	reduced,
}: {
	mainRef: RefObject<HTMLElement | null>;
	heroRef: RefObject<HTMLElement | null>;
	queueRef: RefObject<HTMLElement | null>;
	backRef: RefObject<HTMLButtonElement | null>;
	reduced: boolean;
}) {
	useEffect(() => {
		let frame = 0;
		function update() {
			frame = 0;
			const queue = queueRef.current;
			const hero = heroRef.current;
			const main = mainRef.current;
			if (!main) return;
			if (!queue || !hero) {
				main.style.setProperty("--recede", "0");
				const back = backRef.current;
				if (back) back.hidden = true;
				return;
			}
			const distance = Math.max(
				1,
				queue.getBoundingClientRect().top + window.scrollY - 24,
			);
			const progress = Math.max(0, Math.min(1, window.scrollY / distance));
			main.style.setProperty("--recede", reduced ? "0" : String(progress));
			hero.inert = progress > 0.85;
			const back = backRef.current;
			if (back) back.hidden = progress < 0.35;
		}
		function onScroll() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		window.addEventListener("scroll", onScroll, { passive: true });
		const observer = new ResizeObserver(onScroll);
		const main = mainRef.current;
		if (main) observer.observe(main);
		update();
		return () => {
			window.removeEventListener("scroll", onScroll);
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [reduced, mainRef, heroRef, queueRef, backRef]);
}
