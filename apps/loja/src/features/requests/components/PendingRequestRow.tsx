import { type Contact, contactStatusLabel } from "@chama/domain";
import { ArrowLeftIcon, ClockIcon, EyeIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { formatRequestedAt } from "../model/history";
import { waitingLabel } from "../model/waiting";

function PendingRequestRow({
	contact,
	open,
	selected,
	disabled,
	now,
}: {
	contact: Contact;
	open: (id: string) => void;
	selected: boolean;
	disabled: boolean;
	now: number;
}) {
	const ActionIcon = selected ? EyeIcon : ArrowLeftIcon;
	const statusId = useId();
	return (
		<li>
			<button
				type="button"
				onClick={() => open(contact.id)}
				disabled={disabled}
				aria-current={selected ? "true" : undefined}
				aria-describedby={statusId}
				aria-haspopup={selected ? "dialog" : undefined}
				aria-label={
					selected
						? `Ver detalhes do pedido ${contact.reference}`
						: `Acompanhar pedido ${contact.reference}`
				}
				className="group grid w-full cursor-pointer gap-4 rounded-2xl bg-background/35 p-4 text-left transition-colors duration-150 hover:bg-secondary focus-visible:bg-secondary aria-[current=true]:bg-secondary disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none"
			>
				<span className="flex items-start gap-3">
					<span
						className="grid size-10 shrink-0 place-items-center rounded-full bg-warning/10 text-warning"
						title={contactStatusLabel(contact)}
					>
						<ClockIcon size={21} aria-hidden="true" />
						<span id={statusId} className="sr-only">
							{contactStatusLabel(contact)}
						</span>
					</span>
					<span className="min-w-0 flex-1">
						<span className="block text-xs text-muted-foreground">Pedido </span>
						<span className="mt-0.5 block break-words font-display text-lg font-semibold leading-tight">
							{contact.reference}
						</span>
					</span>
					<ActionIcon
						size={18}
						className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
						aria-hidden="true"
					/>
				</span>
				<span className="grid min-w-0 gap-1">
					<span className="line-clamp-2 break-words text-sm leading-relaxed text-muted-foreground">
						{contact.message}
					</span>
					<time
						dateTime={contact.createdAt}
						title={`Solicitado em ${formatRequestedAt(contact.createdAt)}`}
						className="text-xs tabular-nums text-muted-foreground"
					>
						{contact.status === "awaiting_store"
							? "Retorno informado · confirme o resultado"
							: waitingLabel(contact.createdAt, now)}
					</time>
				</span>
			</button>
		</li>
	);
}

export { PendingRequestRow };
