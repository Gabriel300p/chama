import { type Contact, eventLabel } from "@chama/domain";
import { ContactDetail } from "@chama/ui/composites";
import { useState } from "react";
import { ReopenContact } from "./ReopenContact";

function RequestDetails({
	contact,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
	const [busy, setBusy] = useState(false);
	const waiting = contact
		? Math.max(
				0,
				Math.floor(
					((contact.closedAt ? Date.parse(contact.closedAt) : Date.now()) -
						Date.parse(contact.createdAt)) /
						60000,
				),
			)
		: undefined;
	const restoreFocus = (opener: HTMLElement | null) => {
		if (
			opener?.isConnected &&
			document.getElementById("content")?.contains(opener)
		) {
			opener.focus();
			return;
		}
		const field = document.querySelector<HTMLInputElement>(
			'input[name="reference"]',
		);
		(field ?? document.getElementById("content"))?.focus();
	};
	return (
		<ContactDetail
			contact={contact}
			closeBlocked={busy}
			eventLabels={Object.fromEntries(
				contact?.events.map((event) => [event.id, eventLabel(event)]) ?? [],
			)}
			actions={
				contact && (
					<ReopenContact
						key={`${contact.operationSessionId}:${contact.id}`}
						contact={contact}
						onBusy={setBusy}
					/>
				)
			}
			close={close}
			waitingMinutes={waiting}
			restoreFocus={restoreFocus}
		/>
	);
}
export { RequestDetails };
