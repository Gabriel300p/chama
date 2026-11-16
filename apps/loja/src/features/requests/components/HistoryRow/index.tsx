import type { Contact } from "@chama/domain";
import { Status } from "@chama/ui/composites";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { formatRequestedAt } from "../../model/history";
import { Styles } from "./styles";

function HistoryRow({
	contact,
	open,
	hidden = [],
}: {
	contact: Contact;
	open: (id: string) => void;
	hidden?: string[];
}) {
	return (
		<button
			type="button"
			className={Styles.historyRow}
			onClick={() => open(contact.id)}
			aria-label={`Ver pedido ${contact.reference}`}
		>
			<div className={Styles.historyCopy}>
				<strong>Pedido {contact.reference}</strong>
				{!hidden.includes("message") && (
					<p className={Styles.historyMessage}>{contact.message}</p>
				)}
			</div>
			{!hidden.includes("status") && <Status status={contact.status} />}
			{!hidden.includes("createdAt") && (
				<time className={Styles.historyTime} dateTime={contact.createdAt}>
					{formatRequestedAt(contact.createdAt)}
				</time>
			)}
			<ArrowUpRightIcon size={18} aria-hidden="true" />
		</button>
	);
}
export { HistoryRow };
