import { type Contact, timeLabel } from "@chama/domain";
import { Status } from "@chama/ui/composites";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { RequestStyles } from "../../styles";

function HistoryRow({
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
				className={RequestStyles.historyRow}
				onClick={() => open(contact.id)}
			>
				<div className={RequestStyles.historyCopy}>
					<strong>Pedido {contact.reference}</strong>
					<p className={RequestStyles.historyMessage}>{contact.message}</p>
				</div>
				<Status status={contact.status} />
				<time
					className={RequestStyles.historyTime}
					dateTime={contact.createdAt}
				>
					{new Date(contact.createdAt).toLocaleDateString("pt-BR", {
						timeZone: "America/Sao_Paulo",
						day: "2-digit",
						month: "2-digit",
					})}{" "}
					· {timeLabel(contact.createdAt)}
				</time>
				<ArrowUpRightIcon size={18} aria-hidden="true" />
			</button>
		</li>
	);
}
export { HistoryRow };
