import type { Contact } from "@chama/domain";
import {
	useCallback,
	useEffect,
	useMemo,
	useReducer,
	useSyncExternalStore,
} from "react";
import { emptyNotifications, notificationReducer } from "./model";

function subscribeVisibility(change: () => void) {
	document.addEventListener("visibilitychange", change);
	return () => document.removeEventListener("visibilitychange", change);
}
const visibleSnapshot = () => document.visibilityState !== "hidden";
const serverSnapshot = () => true;

export function useCourierNotifications(
	contacts: Contact[],
	threshold: number,
	tick: number,
	suspended = false,
) {
	const documentVisible = useSyncExternalStore(
		subscribeVisibility,
		visibleSnapshot,
		serverSnapshot,
	);
	const visible = documentVisible && !suspended;
	const [state, dispatch] = useReducer(notificationReducer, undefined, () =>
		notificationReducer(emptyNotifications, {
			type: "observe",
			contacts,
			threshold,
			now: Date.now(),
		}),
	);
	useEffect(() => {
		void tick;
		void visible;
		dispatch({ type: "observe", contacts, threshold, now: Date.now() });
	}, [contacts, threshold, tick, visible]);
	const waitingToBatch = state.phase === "idle" && state.pending.length > 0;
	const currentId = state.current?.id;
	useEffect(() => {
		if (!visible) {
			dispatch({ type: "suspend" });
			return;
		}
		let timer: ReturnType<typeof setTimeout> | undefined;
		if (waitingToBatch)
			timer = setTimeout(() => dispatch({ type: "flush" }), 250);
		else if (state.phase === "visible" && currentId !== undefined)
			timer = setTimeout(
				() => dispatch({ type: "dismiss", id: currentId }),
				2000,
			);
		else if (state.phase === "pulsing")
			timer = setTimeout(() => dispatch({ type: "pulseEnd" }), 900);
		return () => clearTimeout(timer);
	}, [visible, waitingToBatch, state.phase, currentId]);
	const markRead = useCallback(
		(id: string) => dispatch({ type: "read", id, now: Date.now() }),
		[],
	);
	const entered = useCallback(
		(id: number) => dispatch({ type: "entered", id }),
		[],
	);
	const exited = useCallback(
		(id: number) => dispatch({ type: "exited", id }),
		[],
	);
	const unread = useMemo(
		() =>
			state.notices
				.filter((notice) => notice.readAt === null)
				.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
		[state.notices],
	);
	const read = useMemo(
		() =>
			state.notices
				.filter((notice) => notice.readAt !== null)
				.sort((a, b) => (b.readAt ?? 0) - (a.readAt ?? 0)),
		[state.notices],
	);
	return {
		unread,
		read,
		markRead,
		entered,
		exited,
		current: state.current,
		phase: state.phase,
		pulseId: state.pulseId,
		announcement: state.announcement,
	};
}
