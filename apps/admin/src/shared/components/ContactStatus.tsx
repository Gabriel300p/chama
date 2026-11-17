import type { Contact } from "@chama/domain";
import { CheckIcon, ClockIcon } from "@phosphor-icons/react";
import { statusVariants } from "./variants";

function ContactStatus({ status }: { status: Contact["status"] }) {
	const Icon = status === "attended" ? CheckIcon : ClockIcon;
	return (
		<span className={statusVariants({ status })}>
			<Icon
				className={`size-4 shrink-0 ${status === "attended" ? "drop-shadow-admin-confirmed" : ""}`}
				aria-hidden="true"
			/>
			{status === "attended" ? "Conversa confirmada" : "Aguardando retorno"}
		</span>
	);
}
export { ContactStatus };
