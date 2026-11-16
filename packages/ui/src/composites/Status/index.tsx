import { CheckCircleIcon, ClockIcon } from "@phosphor-icons/react";

function Status({ status }: { status: "pending" | "attended" }) {
	const attended = status === "attended";
	const Icon = attended ? CheckCircleIcon : ClockIcon;
	return (
		<span className="status" data-attended={attended}>
			<Icon size={14} weight="fill" />
			{attended ? "Conversa confirmada" : "Aguardando retorno"}
		</span>
	);
}
export { Status };
