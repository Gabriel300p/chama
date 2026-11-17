import { type Contact, contactStatusLabel } from "@chama/domain";
import {
	CheckCircleIcon,
	ClockIcon,
	HourglassIcon,
} from "@phosphor-icons/react";
import { contactStatusLabels } from "../models/contact-status";
import { StatusBadge } from "./StatusBadge";

function ContactStatus({
	status,
	closureKind = null,
}: {
	status: Contact["status"];
	closureKind?: Contact["closureKind"];
}) {
	const Icon =
		status === "closed"
			? CheckCircleIcon
			: status === "awaiting_store"
				? HourglassIcon
				: ClockIcon;
	return (
		<StatusBadge
			tone={
				status === "closed"
					? "brand"
					: status === "awaiting_store"
						? "attention"
						: "warning"
			}
			icon={<Icon className="size-3.5 shrink-0" aria-hidden="true" />}
			title={contactStatusLabel({ status, closureKind })}
		>
			{contactStatusLabels[status]}
		</StatusBadge>
	);
}
export { ContactStatus };
