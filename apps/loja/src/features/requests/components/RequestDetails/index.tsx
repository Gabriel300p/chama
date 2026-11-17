import type { Contact } from "@chama/domain";
import { ContactDetail } from "@chama/ui/composites";

function RequestDetails({
	contact,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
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
			close={close}
			waitingMinutes={waiting}
			restoreFocus={restoreFocus}
		/>
	);
}
export { RequestDetails };
