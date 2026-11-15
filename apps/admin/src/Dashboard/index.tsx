import { type Contact, minutesWaiting, type Period } from "@chama/domain";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Activity } from "../Activity";
import { Overview } from "../Overview";
import { StoreChart } from "../StoreChart";
import { VolumeChart } from "../VolumeChart";

function Dashboard({
	contacts,
	allContacts,
	period,
	open,
}: {
	contacts: Contact[];
	allContacts: Contact[];
	period: Period;
	open: (id: string) => void;
}) {
	const pending = contacts
		.filter((c) => c.status === "pending")
		.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	return (
		<>
			<Overview contacts={contacts} />
			<p className="metrics-note">
				Solicitações criadas no período selecionado.
			</p>
			<div className="dashboard-charts">
				<VolumeChart contacts={allContacts} period={period} />
				<StoreChart contacts={contacts} />
			</div>
			<div className="dashboard-bottom">
				<section className="pending-panel">
					<div className="section-title">
						<h2>Aguardando uma conversa</h2>
						<Link
							className="text-link"
							to="/contatos"
							search={(prev: Record<string, unknown>) => ({
								...prev,
								period,
								status: "pending",
								page: 1,
							})}
						>
							Ver todos <ArrowUpRightIcon aria-hidden="true" />
						</Link>
					</div>
					{pending.length ? (
						<ul>
							{pending.slice(0, 3).map((c) => (
								<li key={c.id}>
									<button type="button" onClick={() => open(c.id)}>
										<div>
											<strong>Pedido {c.reference}</strong>
											<span>
												{c.store} · {c.courier.split(" ")[0]}
											</span>
										</div>
										<span className="waiting-label">
											Há {minutesWaiting(c)} min
										</span>
										<ArrowUpRightIcon aria-hidden="true" />
									</button>
								</li>
							))}
						</ul>
					) : (
						<p className="empty-copy">
							Tudo em dia por aqui. Nenhum retorno pendente neste período.
						</p>
					)}
				</section>
				<Activity contacts={allContacts} period={period} />
			</div>
		</>
	);
}
export { Dashboard };
