import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { backlogRoute } from "../../../shared/content/backlog-routes";
import { backlogView } from "./return-state";

export function useBacklogReturn() {
	const hash = useLocation({ select: (location) => location.hash });
	const galleryKey = useLocation({
		select: (location) => location.state.__TSR_key,
	});
	useEffect(() => {
		const anchorId = hash.startsWith("ideia-")
			? hash.slice(6).toUpperCase()
			: undefined;
		const id =
			galleryKey && galleryKey === backlogView.galleryKey
				? backlogView.itemId
				: (anchorId ??
					(!hash && backlogView.returning ? backlogView.itemId : undefined));
		if (!id || !backlogRoute(id)) return;
		const frame = requestAnimationFrame(() => {
			const link = document.querySelector<HTMLElement>(
				`[data-backlog-open="${id}"]`,
			);
			if (!link) return;
			const group = link.closest("details");
			if (group) group.open = true;
			if (backlogView.itemId === id && backlogView.scrollY !== undefined)
				window.scrollTo({ top: backlogView.scrollY, behavior: "instant" });
			else link.scrollIntoView({ block: "center", behavior: "instant" });
			link.focus({ preventScroll: true });
			backlogView.returning = false;
		});
		return () => cancelAnimationFrame(frame);
	}, [hash, galleryKey]);
}
