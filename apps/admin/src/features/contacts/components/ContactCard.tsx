import { type Contact, minutesWaiting } from "@chama/domain";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { AttentionBadge } from "../../../shared/components/AttentionBadge";
import { ContactStatus } from "../../../shared/components/ContactStatus";
import { dateTime, waitingLabel } from "../../../shared/format";
import { useTablePreferences } from "../../../shared/preferences/context";
import { contactCard } from "./styles";

function ContactCard({
	contact,
	open,
	attentionMinutes,
}: {
	contact: Contact;
	open: (id: string) => void;
	attentionMinutes: number;
}) {
	const { preferences } = useTablePreferences();
	return (
		<button
			type="button"
			aria-label={`Ver pedido ${contact.reference}`}
			onClick={() => open(contact.id)}
			className={contactCard({ density: preferences.density })}
		>
			<div className="flex justify-between gap-3">
				<strong className="font-semibold">Pedido {contact.reference}</strong>
				<ArrowUpRightIcon className="size-5 shrink-0 text-muted-foreground" />
			</div>
			{preferences.columns.store && <p className="text-sm">{contact.store}</p>}
			<p className="text-xs text-muted-foreground">
				{preferences.columns.courier && <>{contact.courier} · </>}
				{dateTime(contact.createdAt)}
			</p>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="space-y-2">
					<ContactStatus status={contact.status} />
					<AttentionBadge contact={contact} minutes={attentionMinutes} />
				</div>
				{contact.status === "pending" && preferences.columns.waiting && (
					<span className="text-xs text-muted-foreground">
						Há {waitingLabel(minutesWaiting(contact))}
					</span>
				)}
			</div>
		</button>
	);
}
export { ContactCard };
