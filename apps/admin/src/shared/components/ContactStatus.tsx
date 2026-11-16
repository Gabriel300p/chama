import type { Contact } from "@chama/domain";
import { CheckCircleIcon, ClockIcon } from "@phosphor-icons/react";
import { statusVariants } from "./styles";

function ContactStatus({ status }: { status: Contact["status"] }) {
	const Icon = status === "attended" ? CheckCircleIcon : ClockIcon;
	return (
		<span className={statusVariants({ status })}>
			<Icon className="size-4 shrink-0" aria-hidden="true" />
			{status === "attended" ? "Conversa confirmada" : "Aguardando retorno"}
		</span>
	);
}
export { ContactStatus };
