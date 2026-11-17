import { useContactRuntime } from "@chama/data";
import type { Contact } from "@chama/domain";
import { useToast } from "@chama/ui/toast";
import { useEffect, useRef } from "react";

function useTerminalNotifications(
	contacts: Contact[] | undefined,
	storeId: string,
	open: (id: string) => void,
) {
	const { id, generation } = useContactRuntime();
	const { showToast } = useToast();
	const seen = useRef<{
		scope: string;
		session?: string;
		events: Set<string>;
	} | null>(null);
	useEffect(() => {
		if (!contacts) return;
		const scope = `${id}:${generation}:${storeId}`;
		const session = contacts[0]?.operationSessionId;
		const baseline = seen.current;
		const events = new Set(
			contacts.flatMap((contact) => contact.events.map((event) => event.id)),
		);
		seen.current = { scope, session: session ?? baseline?.session, events };
		if (
			!baseline ||
			baseline.scope !== scope ||
			(baseline.session && session && baseline.session !== session)
		)
			return;
		for (const contact of contacts) {
			const terminal = [...contact.events]
				.reverse()
				.find(
					(event) =>
						event.kind === "confirmed" ||
						event.outcome === "contact_made" ||
						event.outcome === "no_longer_needed",
				);
			if (!terminal || baseline.events.has(terminal.id)) continue;
			showToast({
				type: "info",
				title: `Pedido ${contact.reference} · ${terminal.outcome === "no_longer_needed" ? "Dispensado" : "Retorno informado"}`,
				message: `${terminal.actor} registrou o encerramento. Confira o histórico.`,
				action: { label: "Ver contato", onClick: () => open(contact.id) },
			});
		}
	}, [contacts, storeId, id, generation, showToast, open]);
}
export { useTerminalNotifications };
