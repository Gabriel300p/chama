import type { Contact } from "@chama/domain";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { pendingContacts } from "../../model/pending";
import { RequesterSearchSchema } from "../../schemas/search";
import { RequestStyles } from "../../styles";
import { JourneyCard } from "../JourneyCard";
import { PendingRequestRow } from "../PendingRequestRow";

function PendingRequests({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	const pending = pendingContacts(contacts);
	return (
		<aside className={RequestStyles.panel} aria-labelledby="pending-title">
			<div className={RequestStyles.waitingHeader}>
				<h2 id="pending-title" className={RequestStyles.waitingTitle}>
					Aguardando retorno
				</h2>
				<span className={RequestStyles.count}>
					{pending.length}
					<span className="sr-only"> solicitações pendentes</span>
				</span>
			</div>
			{pending.length > 0 ? (
				<ul className={RequestStyles.list} aria-label="Solicitações pendentes">
					{pending.map((contact) => (
						<PendingRequestRow key={contact.id} contact={contact} open={open} />
					))}
				</ul>
			) : (
				<JourneyCard />
			)}
			<Link
				className={RequestStyles.historyLink}
				to="/contatos"
				search={(previous) => RequesterSearchSchema.parse(previous)}
			>
				Ver todos os contatos
				<ArrowUpRightIcon size={16} aria-hidden="true" />
			</Link>
			{pending.length > 0 && (
				<p className={RequestStyles.secondary}>
					Conversa confirmada? O contato fica salvo no histórico.
				</p>
			)}
		</aside>
	);
}
export { PendingRequests };
