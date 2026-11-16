import { type Contact, needsAttention } from "@chama/domain";
import { WarningCircleIcon } from "@phosphor-icons/react";

function AttentionBadge({
	contact,
	minutes,
}: {
	contact: Contact;
	minutes: number;
}) {
	if (!needsAttention(contact, minutes)) return null;
	return (
		<span
			className="flex items-center gap-1.5 text-xs text-[var(--status-pending)]"
			data-attention="true"
			title={`Pendência há pelo menos ${minutes} minutos`}
		>
			<WarningCircleIcon className="size-4 shrink-0" aria-hidden="true" />
			Atenção
			<span className="sr-only">
				: pendência há pelo menos {minutes} minutos
			</span>
		</span>
	);
}
export { AttentionBadge };
