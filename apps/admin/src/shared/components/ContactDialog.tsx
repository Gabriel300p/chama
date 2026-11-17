import { type Contact, Participants } from "@chama/domain";
import { ContactDetail } from "@chama/ui/composites/contact-detail";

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
					((contact.attendedAt ? Date.parse(contact.attendedAt) : Date.now()) -
						Date.parse(contact.createdAt)) /
						60000,
				),
			)
		: undefined;
	return (
		<ContactDetail
			contact={contact}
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
