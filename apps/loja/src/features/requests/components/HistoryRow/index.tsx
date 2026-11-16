import { type Contact, timeLabel } from "@chama/domain";
import { Status } from "@chama/ui/composites";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Styles } from "./styles";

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
				className={Styles.historyRow}
				onClick={() => open(contact.id)}
			>
				<div className={Styles.historyCopy}>
					<strong>Pedido {contact.reference}</strong>
					<p className={Styles.historyMessage}>{contact.message}</p>
				</div>
				<Status status={contact.status} />
				<time className={Styles.historyTime} dateTime={contact.createdAt}>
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
