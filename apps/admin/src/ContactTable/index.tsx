import { type Contact, minutesWaiting, timeLabel } from "@chama/domain";
import { Feedback, Status } from "@chama/ui";
import { ArrowUpRightIcon, ClockIcon } from "@phosphor-icons/react";

function ContactTable({
	contacts,
	open,
}: {
	contacts: Contact[];
	open: (id: string) => void;
}) {
	if (!contacts.length)
		return <Feedback empty="Nenhum contato corresponde aos filtros" />;
	return (
		<>
			<div className="desktop-table">
				<table>
					<caption className="sr-only">
						Solicitações de contato e situação do retorno
					</caption>
					<thead>
						<tr>
							<th>Pedido</th>
							<th>Loja / contato</th>
							<th>Entregador</th>
							<th>Situação</th>
							<th>Espera</th>
							<th>
								<span className="sr-only">Detalhes</span>
							</th>
						</tr>
					</thead>
					<tbody>
						{contacts.map((c) => (
							<tr key={c.id}>
								<td>
									<button
										type="button"
										className="reference-button"
										onClick={() => open(c.id)}
									>
										#{c.reference}
									</button>
									<span className="table-secondary">
										{timeLabel(c.createdAt)}
									</span>
								</td>
								<td>
									<strong>{c.store}</strong>
									<span className="table-secondary">
										{c.contactName || "Equipe da loja"}
									</span>
								</td>
								<td>
									<div className="table-person">
										<span className="person-dot">{c.courier[0]}</span>
										{c.courier.split(" ")[0]}
									</div>
								</td>
								<td>
									<Status status={c.status} />
								</td>
								<td>
									<span
										className="table-wait"
										data-attention={
											c.status === "pending" && minutesWaiting(c) >= 15
										}
									>
										{c.status === "pending" ? (
											<>
												<ClockIcon size={15} />
												{minutesWaiting(c)} min
											</>
										) : (
											"—"
										)}
									</span>
								</td>
								<td>
									<button
										type="button"
										className="table-detail"
										aria-label={`Ver pedido ${c.reference}`}
										onClick={() => open(c.id)}
									>
										<ArrowUpRightIcon size={19} />
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<ul className="mobile-contacts">
				{contacts.map((c) => (
					<li key={c.id}>
						<button type="button" onClick={() => open(c.id)}>
							<div>
								<strong>Pedido {c.reference}</strong>
								<ArrowUpRightIcon size={18} />
							</div>
							<p>
								{c.store} · {c.courier.split(" ")[0]}
							</p>
							<Status status={c.status} />
						</button>
					</li>
				))}
			</ul>
		</>
	);
}
export { ContactTable };
