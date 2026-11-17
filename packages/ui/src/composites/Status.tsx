import {
	CheckCircleIcon,
	ClockIcon,
	MinusCircleIcon,
} from "@phosphor-icons/react";

import { cn } from "../cn";

function Status({
	status,
	label,
	tone,
}: {
	label?: string;
	tone?: "warning" | "success" | "neutral";
	status: "pending" | "attended" | "dismissed" | "awaiting_store" | "closed";
}) {
	const attended = status === "attended" || status === "closed";
	const Icon = attended
		? CheckCircleIcon
		: status === "dismissed"
			? MinusCircleIcon
			: ClockIcon;
	const color =
		tone ??
		(attended ? "success" : status === "dismissed" ? "neutral" : "warning");
	return (
		<span
			className={cn(
				"status inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-5 whitespace-nowrap",
				color === "warning"
					? "bg-warning/10 text-warning"
					: color === "success"
						? "bg-success/10 text-success"
						: "bg-secondary text-muted-foreground",
			)}
			data-attended={attended}
			data-dismissed={status === "dismissed"}
		>
			<Icon size={14} weight="fill" />
			{label ??
				(status === "awaiting_store"
					? "Aguardando Loja"
					: status === "closed"
						? "Encerrada"
						: attended
							? "Retorno informado"
							: status === "dismissed"
								? "Dispensado"
								: "Aguardando retorno")}
		</span>
	);
}
export { Status };
