import { type RefObject, useCallback, useEffect, useRef } from "react";

/** A return to the hero is interruptible; a later choice owns its focus and scroll. */
export function useContactReturn(
	reduced: boolean,
	scope: RefObject<HTMLElement | null>,
	hero: RefObject<HTMLElement | null>,
) {
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const frame = useRef<number | null>(null);
	const request = useRef<{
		focus: boolean;
		headingId: "contact-heading" | "empty-heading";
	} | null>(null);
	const cancelReturn = useCallback(() => {
		if (timer.current !== null) clearTimeout(timer.current);
		if (frame.current !== null) cancelAnimationFrame(frame.current);
		timer.current = null;
		frame.current = null;
		request.current = null;
	}, []);

	useEffect(() => {
		window.addEventListener("wheel", cancelReturn, { passive: true });
		window.addEventListener("touchstart", cancelReturn, { passive: true });
		window.addEventListener("pointerdown", cancelReturn, { passive: true });
		// Cancel the previous return before a keyboard click schedules its own.
		window.addEventListener("keydown", cancelReturn, true);
		window.addEventListener("blur", cancelReturn);
		document.addEventListener("visibilitychange", cancelReturn);
		return () => {
			cancelReturn();
			window.removeEventListener("wheel", cancelReturn);
			window.removeEventListener("touchstart", cancelReturn);
			window.removeEventListener("pointerdown", cancelReturn);
			window.removeEventListener("keydown", cancelReturn, true);
			window.removeEventListener("blur", cancelReturn);
			document.removeEventListener("visibilitychange", cancelReturn);
		};
	}, [cancelReturn]);

	const returnToContact = useCallback(
		({
			delay = 0,
			focus = false,
			headingId = "contact-heading",
		}: {
			delay?: number;
			focus?: boolean;
			headingId?: "contact-heading" | "empty-heading";
		} = {}) => {
			cancelReturn();
			request.current = { focus, headingId };
			const finish = () => {
				frame.current = null;
				request.current = null;
				if (hero.current) hero.current.inert = false;
				if (focus)
					scope.current
						?.querySelector<HTMLElement>(`#${headingId}`)
						?.focus({ preventScroll: true });
			};
			const start = () => {
				timer.current = null;
				const from = window.scrollY;
				if (reduced || from <= 1) {
					window.scrollTo({ top: 0, behavior: "instant" });
					// Let the selected card commit before its heading receives focus.
					frame.current = requestAnimationFrame(finish);
					return;
				}
				const started = performance.now();
				const step = (now: number) => {
					const progress = Math.min(1, (now - started) / 400);
					const remaining = (1 - progress) ** 3;
					window.scrollTo({ top: from * remaining, behavior: "instant" });
					if (progress < 1) frame.current = requestAnimationFrame(step);
					else finish();
				};
				frame.current = requestAnimationFrame(step);
			};
			if (delay > 0 && !reduced) timer.current = setTimeout(start, delay);
			else start();
		},
		[cancelReturn, reduced, scope, hero],
	);

	useEffect(() => {
		if (reduced && request.current) returnToContact(request.current);
	}, [reduced, returnToContact]);
	return { returnToContact, cancelReturn };
}
