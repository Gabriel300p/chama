import {
	CheckCircleIcon,
	ClockIcon,
	MinusCircleIcon,
} from "@phosphor-icons/react";

function Status({ status }: { status: "pending" | "attended" | "dismissed" }) {
	const attended = status === "attended";
	const Icon = attended
		? CheckCircleIcon
		: status === "dismissed"
			? MinusCircleIcon
			: ClockIcon;
	return (
		<span
			className={
				'inline-flex items-center gap-1.5 text-size-label leading-[20px] text-[var(--status-pending,_#87531a)] whitespace-nowrap [&[data-attended="true"]]:text-[var(--status-attended,_#22704e)] [&[data-dismissed="true"]]:text-muted-foreground status themed:text-(--chama-ui-warning) themed:[&[data-attended="true"]]:text-(--chama-ui-success)'
			}
			data-attended={attended}
			data-dismissed={status === "dismissed"}
		>
			<Icon size={14} weight="fill" />
			{attended
				? "Retorno informado"
				: status === "dismissed"
					? "Dispensado"
					: "Aguardando retorno"}
		</span>
	);
}
export { Status };
