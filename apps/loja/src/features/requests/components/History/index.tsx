import type { Contact } from "@chama/domain";
import { Feedback, Pagination } from "@chama/ui/composites";
import { useHistory } from "../../hooks/useHistory";
import { RequestStyles } from "../../styles";
import { HistoryRow } from "../HistoryRow";
import { HistoryToolbar } from "../HistoryToolbar";

function History({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	const history = useHistory(contacts);
	return (
		<section className="rounded-2xl bg-card" aria-label="Histórico de contatos">
			<HistoryToolbar value={history.value} update={history.update} />
			{history.rows.length > 0 ? (
				<ul
					className={RequestStyles.historyRows}
					aria-label="Contatos no histórico"
				>
					{history.visible.map((contact) => (
						<HistoryRow key={contact.id} contact={contact} open={open} />
					))}
				</ul>
			) : (
				<Feedback empty="Nenhum contato por aqui" />
			)}
			<Pagination
				page={history.page}
				total={history.rows.length}
				onChange={(page) => history.update({ page })}
			/>
		</section>
	);
}
export { History };
