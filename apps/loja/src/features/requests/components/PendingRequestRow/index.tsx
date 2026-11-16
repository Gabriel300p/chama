import { type Contact, minutesWaiting } from "@chama/domain";
import { ArrowUpRightIcon, ClockIcon } from "@phosphor-icons/react";
import { RequestStyles } from "../../styles";

function PendingRequestRow({
	contact,
	open,
}: {
	contact: Contact;
	open: (id: string) => void;
}) {
	return (
		<li>
			<button
				type="button"
				className={RequestStyles.row}
				onClick={() => open(contact.id)}
			>
				<div className={RequestStyles.rowTop}>
					<strong>Pedido {contact.reference}</strong>
					<ArrowUpRightIcon size={18} aria-hidden="true" />
				</div>
				<p className={RequestStyles.message}>{contact.message}</p>
				<div className={RequestStyles.metadata}>
					<span className={RequestStyles.pending}>
						<ClockIcon size={14} aria-hidden="true" />
						Aguardando
					</span>
					<span>Há {minutesWaiting(contact)} min</span>
				</div>
			</button>
		</li>
	);
}
export { PendingRequestRow };
