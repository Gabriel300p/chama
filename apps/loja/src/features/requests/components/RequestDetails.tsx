import { type Contact, contactStatusLabel, eventLabel } from "@chama/domain";
import { ContactDetail } from "@chama/ui/composites";
import { useState } from "react";
import { RequestStatus } from "./RequestStatus";
import { StoreDecision } from "./StoreDecision";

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
					((contact.courierConfirmedAt
						? Date.parse(contact.courierConfirmedAt)
						: contact.closedAt
							? Date.parse(contact.closedAt)
							: Date.now()) -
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
			contact={
				contact
					? { ...contact, statusLabel: contactStatusLabel(contact) }
					: undefined
			}
			status={contact && <RequestStatus contact={contact} />}
			closeBlocked={busy}
			eventLabels={Object.fromEntries(
				contact?.events.map((event) => [event.id, eventLabel(event)]) ?? [],
			)}
			actions={
				contact && (
					<StoreDecision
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
