import { type Contact, minutesWaiting } from "@chama/domain";
import { ArrowUpRightIcon, ClockIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { JourneyCard } from "../JourneyCard";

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
		<aside className="recent-panel" aria-labelledby="recent-title">
			<p className="store-eyebrow">ACOMPANHAMENTO</p>
			<div className="recent-heading">
				<h2 id="recent-title">Aguardando retorno</h2>
				<span className="count-pill">
					{pending.length}
					<span className="sr-only"> solicitações pendentes</span>
				</span>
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
									<span>
										<ClockIcon size={14} aria-hidden="true" /> Aguardando
									</span>
									<span>Há {minutesWaiting(c)} min</span>
								</span>
							</button>
						</li>
					))}
				</ul>
			) : (
				<JourneyCard />
			)}
			<Link
				className="text-link recent-all"
				to="/contatos"
				search={(prev: Record<string, unknown>) => ({ ...prev })}
			>
				Ver todos os contatos <span aria-hidden="true">↗</span>
			</Link>
			{pending.length > 0 && (
				<p className="tracking-note">
					Conversa confirmada? O contato fica salvo no histórico.
				</p>
			)}
		</aside>
	);
}
export { RecentContacts };
