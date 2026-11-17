import { type Contact, contactStatusLabel } from "@chama/domain";
import { CheckIcon, ClockIcon } from "@phosphor-icons/react";
import { statusVariants } from "./variants";

function ContactStatus({
	status,
	closureKind = null,
}: {
	status: Contact["status"];
	closureKind?: Contact["closureKind"];
}) {
	const Icon = status === "closed" ? CheckIcon : ClockIcon;
	return (
		<span className={statusVariants({ status })}>
			<Icon className="size-4 shrink-0" aria-hidden="true" />
			{contactStatusLabel({ status, closureKind })}
		</span>
	);
}
export { ContactStatus };
