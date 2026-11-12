import { Check, Clock3 } from "lucide-react";

function StatusBadge({ status }: { status: "pendente" | "atendida" }) {
	const isAttended = status === "atendida";
	const Icon = isAttended ? Check : Clock3;
	return (
		<span className="status-badge" data-status={status}>
			<Icon size={13} aria-hidden="true" />
			{isAttended ? "Atendida" : "Aguardando retorno"}
		</span>
	);
}

export { StatusBadge };
