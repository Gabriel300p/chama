import { type Contact, minutesWaiting } from "@chama/domain";
import { Feedback } from "@chama/ui";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";

function RecentContacts({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	const pending = contacts
		.filter((c) => c.status === "pending")
		.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	return (
		<aside className="recent-panel">
			<div className="recent-heading">
				<h2>Aguardando retorno</h2>
				<span className="count-pill">{pending.length}</span>
			</div>
			{pending.length ? (
				<ul className="recent-list">
					{pending.slice(0, 3).map((c) => (
						<li key={c.id}>
							<button type="button" onClick={() => open(c.id)}>
								<div className="recent-top">
									<strong>Pedido {c.reference}</strong>
									<ArrowUpRightIcon size={18} aria-hidden="true" />
								</div>
								<p>{c.message}</p>
								<span className="recent-bottom">
									Há {minutesWaiting(c)} min
								</span>
							</button>
						</li>
					))}
				</ul>
			) : (
				<Feedback empty="Tudo em dia por aqui" />
			)}
			<Link
				className="text-link recent-all"
				to="/contatos"
				search={(prev: Record<string, unknown>) => ({ ...prev })}
			>
				Ver todos os contatos <span aria-hidden="true">↗</span>
			</Link>
		</aside>
	);
}
export { RecentContacts };
