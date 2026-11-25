import type { Contact } from "@chama/domain";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { oldestPending } from "./conversations";
import { useContactReturn } from "./useContactReturn";
export function useConversationSelection({
	contacts,
	pending,
	history,
	byId,
	initialContactId,
	onSelectionChange,
	reduced,
	scope,
	hero,
}: {
	contacts: Contact[];
	pending: Contact[];
	history: Contact[];
	byId: Map<string, Contact>;
	initialContactId?: string | null;
	onSelectionChange: (id: string | null | undefined) => void;
	reduced: boolean;
	scope: RefObject<HTMLElement | null>;
	hero: RefObject<HTMLElement | null>;
}) {
	const [selectedId, updateSelectedId] = useState<string | null | undefined>(
		initialContactId,
	);
	const mounted = useRef(true);
	const setSelectedId = (id: string | null | undefined) => {
		if (!mounted.current) return;
		onSelectionChange(id);
		updateSelectedId(id);
	};
	const selection = useRef(selectedId);

	const [completedId, setCompletedId] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);
	const [lastConfirmedId, setLastConfirmedId] = useState<string | null>(null);
	const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const focusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const focusEmpty = useRef(false);
	const latest = useRef(contacts);
	latest.current = contacts;
	const { returnToContact, cancelReturn } = useContactReturn(
		reduced,
		scope,
		hero,
	);
	const selected = byId.get(selectedId ?? "") ?? pending[0];
	// Remember automatic selection so a later snapshot cannot change the open card.
	if (selected && selected.id !== selectedId) updateSelectedId(selected.id);
	selection.current = selected?.id ?? null;
	useEffect(() => {
		mounted.current = true;
		return () => {
			mounted.current = false;
			if (successTimer.current) clearTimeout(successTimer.current);
			if (focusTimer.current) clearTimeout(focusTimer.current);
		};
	}, []);
	function choose(id: string, focus = false, delay = 0) {
		if (busy || completedId) return;
		focusEmpty.current = false;
		if (focusTimer.current) clearTimeout(focusTimer.current);
		setSelectedId(id);
		returnToContact({ delay, focus });
	}

	function chooseHistory(id: string, keyboard: boolean) {
		if (busy || completedId) return;
		if (selected?.id !== id) {
			choose(id, keyboard, keyboard ? 0 : 160);
			return;
		}
		closeHistory(keyboard);
	}

	function closeHistory(keyboard: boolean) {
		if (busy || completedId || selected?.status === "pending") return;
		if (pending[0]) {
			choose(pending[0].id, keyboard);
			return;
		}
		focusEmpty.current = keyboard;
		cancelReturn();
		if (focusTimer.current) clearTimeout(focusTimer.current);
		selection.current = null;
		setSelectedId(null);
		returnToContact();
	}

	function emptyHeadingRef(node: HTMLHeadingElement | null) {
		if (!node || !focusEmpty.current) return;
		focusEmpty.current = false;
		node.focus({ preventScroll: true });
	}

	function complete(id: string) {
		cancelReturn();
		setLastConfirmedId(id);
		setSelectedId(id);
		setCompletedId(id);
		successTimer.current = setTimeout(
			() => {
				const next =
					oldestPending(latest.current, id) ??
					latest.current.find(
						(contact) => contact.id === id && contact.status === "pending",
					);
				setSelectedId(next?.id);
				setCompletedId(null);
				focusTimer.current = setTimeout(
					() =>
						scope.current
							?.querySelector<HTMLElement>(
								next ? "#contact-heading" : "#empty-heading",
							)
							?.focus({ preventScroll: true }),
					reduced ? 60 : 240,
				);
			},
			reduced ? 80 : 900,
		);
	}
	const deckContacts = useMemo(
		() =>
			selected && selected.status !== "pending" && !busy && !completedId
				? history
				: selected && selected.status !== "pending"
					? [...pending, selected].sort((a, b) =>
							a.createdAt.localeCompare(b.createdAt),
						)
					: pending,
		[selected, busy, completedId, history, pending],
	);
	const selectedIndex = useMemo(
		() =>
			Math.max(
				0,
				deckContacts.findIndex((c) => c.id === selected?.id),
			),
		[deckContacts, selected?.id],
	);

	return {
		selected,
		selection,
		completedId,
		busy,
		setBusy,
		lastConfirmedId,
		deckContacts,
		selectedIndex,
		choose,
		chooseHistory,
		closeHistory,
		emptyHeadingRef,
		complete,
		cancelReturn,
		returnToContact,
		setSelectedId,
	};
}
