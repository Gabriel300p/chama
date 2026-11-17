import { CheckCircleIcon, ClockIcon } from "@phosphor-icons/react";

function Status({ status }: { status: "pending" | "attended" }) {
	const attended = status === "attended";
	const Icon = attended ? CheckCircleIcon : ClockIcon;
	return (
		<span
			className={
				'inline-flex items-center gap-1.5 text-size-label leading-[20px] text-[var(--status-pending,_#87531a)] whitespace-nowrap [&[data-attended="true"]]:text-[var(--status-attended,_#22704e)] status themed:text-(--chama-ui-warning) themed:[&[data-attended="true"]]:text-(--chama-ui-success)'
			}
			data-attended={attended}
		>
			<Icon size={14} weight="fill" />
			{attended ? "Conversa confirmada" : "Aguardando retorno"}
		</span>
	);
}
export { Status };
