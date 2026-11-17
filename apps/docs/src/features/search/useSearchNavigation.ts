import { useRouter } from "@tanstack/react-router";
import type { RefObject } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SearchTarget } from "./types";

/** Search waits for route resolution and its visual transition before moving focus. */
export function useSearchNavigation(
	path: string,
	main: RefObject<HTMLElement | null>,
	reveal: (path: string) => void,
) {
	const router = useRouter();
	const [pending, setPending] = useState<SearchTarget>();
	const [readyRoute, setReadyRoute] = useState<string>();
	const request = useRef(0);
	const [error, setError] = useState(false);
	const select = useCallback(
		async (target: SearchTarget) => {
			const id = ++request.current;
			setError(false);
			try {
				await router.navigate({
					to: target.path,
					hash: target.sectionId,
					hashScrollIntoView: false,
					resetScroll: false,
				});
			} catch {
				if (id === request.current) {
					setError(true);
					main.current?.focus({ preventScroll: true });
				}
				return;
			}
			if (id !== request.current) return;
			reveal(target.path);
			setPending({ ...target });
		},
		[router, reveal, main],
	);
	useEffect(() => {
		if (!pending || pending.path !== path || readyRoute !== path) return;
		const frame = requestAnimationFrame(() => {
			const root = main.current;
			if (!root) return;
			const target =
				(pending.sectionId
					? root.querySelector<HTMLElement>(`#${CSS.escape(pending.sectionId)}`)
					: root.querySelector<HTMLElement>("h1")) ?? root;
			for (
				let ancestor = target.parentElement;
				ancestor && ancestor !== root;
				ancestor = ancestor.parentElement
			) {
				if (ancestor instanceof HTMLDetailsElement) ancestor.open = true;
			}
			if (target instanceof HTMLDetailsElement) target.open = true;
			target.tabIndex = -1;
			target.classList.add("scroll-mt-28");
			target.focus({ preventScroll: true });
			target.scrollIntoView({ block: "start", behavior: "instant" });
			setPending(undefined);
		});
		return () => cancelAnimationFrame(frame);
	}, [pending, path, readyRoute, main]);
	return { select, onReady: setReadyRoute, error };
}
