import { type Contact, contactStatusLabel } from "@chama/domain";
import {
	ArrowCounterClockwiseIcon,
	CheckCircleIcon,
	ClockIcon,
	HourglassIcon,
} from "@phosphor-icons/react";
import {
	adminContactStatus,
	contactStatusLabels,
} from "../models/contact-status";
import { StatusBadge } from "./StatusBadge";

const statusIcons = {
	closed: CheckCircleIcon,
	awaiting_store: HourglassIcon,
	pending: ClockIcon,
	reopened: ArrowCounterClockwiseIcon,
};

function ContactStatus({ contact }: { contact: Contact }) {
	const status = adminContactStatus(contact);
	const Icon = statusIcons[status];
	return (
		<StatusBadge
			tone={
				status === "closed"
					? "brand"
					: status === "awaiting_store" || status === "reopened"
						? "attention"
						: "warning"
			}
			icon={<Icon className="size-3.5 shrink-0" aria-hidden="true" />}
			title={
				status === "reopened"
					? "Contato reaberto e aguardando retorno"
					: contactStatusLabel(contact)
			}
		>
			{contactStatusLabels[status]}
		</StatusBadge>
	);
}
export { ContactStatus };
