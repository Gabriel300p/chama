import { type Contact, contactStatusLabel } from "@chama/domain";
import { Status } from "@chama/ui/status";

function RequestStatus({ contact }: { contact: Contact }) {
	return (
		<Status
			status={
				contact.closureKind === "store_dismissed" ? "dismissed" : contact.status
			}
			label={contactStatusLabel(contact)}
			tone={
				contact.status !== "closed" || contact.closureKind === "automatic"
					? "warning"
					: contact.closureKind === "store_confirmed"
						? "success"
						: "neutral"
			}
		/>
	);
}
export { RequestStatus };
