import { useContacts } from "@chama/data";
import { Participants } from "@chama/domain";
import { useSearch } from "@tanstack/react-router";
import { useState } from "react";
import {
	initialWorkspaceView,
	selectedContact,
	type WorkspaceView,
} from "../model/workspace";
import { RequesterSearchSchema } from "../schemas/search";
import { useTerminalNotifications } from "./useTerminalNotifications";

function useRequesterController() {
	const search = RequesterSearchSchema.parse(useSearch({ strict: false }));
	const pair =
		Participants.find((p) => p.id === search.participant) ?? Participants[0];
	const query = useContacts(pair.id);
	const [detail, setDetail] = useState<string | null>(null);
	useTerminalNotifications(query.data, pair.id, setDetail);
	const [views, setViews] = useState<Record<string, WorkspaceView>>({});
	const [sending, setSending] = useState(false);
	const [interacted, setInteracted] = useState(false);
	const savedView = views[pair.id];
	const missingSelection =
		savedView?.kind === "contact" &&
		query.data &&
		!query.data.some((contact) => contact.id === savedView.id);
	const view: WorkspaceView = missingSelection
		? { kind: "compose" }
		: (savedView ?? initialWorkspaceView(query.data ?? []));
	// An external clear must not resurrect a selected dialog/contact on restore.
	if (
		detail &&
		query.data &&
		!query.data.some((contact) => contact.id === detail)
	)
		setDetail(null);
	// Remember the initial selection once data arrives, including after it is attended.
	if (query.data && (!savedView || missingSelection)) {
		setViews((previous) => ({ ...previous, [pair.id]: view }));
	}
	const select = (id: string) => {
		setViews((previous) => ({
			...previous,
			[pair.id]: { kind: "contact", id },
		}));
		setInteracted(true);
	};
	const compose = () => {
		setViews((previous) => ({ ...previous, [pair.id]: { kind: "compose" } }));
		setInteracted(true);
	};
	return {
		pair,
		query,
		detail,
		open: setDetail,
		search,
		selected: selectedContact(query.data ?? [], view),
		select,
		compose,
		sending,
		setSending,
		interacted,
	};
}
export { useRequesterController };
