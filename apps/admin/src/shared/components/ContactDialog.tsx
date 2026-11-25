import {
	type Contact,
	contactStatusLabel,
	eventLabel,
	Participants,
} from "@chama/domain";
import { ContactDetail } from "@chama/ui/composites/contact-detail";
import {
	adminContactStatus,
	contactStatusLabels,
} from "../models/contact-status";
import { ContactFlags } from "./ContactFlags";
import { ContactStatus } from "./ContactStatus";

import { EntityLink } from "./EntityLink";

function ContactDialog({
	contact,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
	const pair = Participants.find(
		(participant) => participant.id === contact?.storeId,
	);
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
	return (
		<ContactDetail
			contact={
				contact
					? {
							...contact,
							statusLabel:
								adminContactStatus(contact) === "reopened"
									? contactStatusLabels.reopened
									: contactStatusLabel(contact),
						}
					: undefined
			}
			eventLabels={Object.fromEntries(
				contact?.events.map((event) => [event.id, eventLabel(event)]) ?? [],
			)}
			actions={contact && <ContactFlags contact={contact} />}
			status={contact && <ContactStatus contact={contact} detailed />}
			close={close}
			internalPhone={pair?.internalPhone}
			storeLink={
				contact && (
					<EntityLink kind="stores" id={contact.storeId} name={contact.store} />
				)
			}
			courierLink={
				contact && (
					<EntityLink
						kind="couriers"
						id={contact.courierId}
						name={contact.courier}
					/>
				)
			}
			waitingMinutes={waiting}
			restoreFocus={(opener) => {
				if (opener?.isConnected) opener.focus();
				else document.getElementById("admin-content")?.focus();
			}}
		/>
	);
}
export { ContactDialog };
