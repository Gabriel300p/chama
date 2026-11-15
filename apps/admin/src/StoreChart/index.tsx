import { type Contact, Participants } from "@chama/domain";

function StoreChart({ contacts }: { contacts: Contact[] }) {
	const total = contacts.length;
	return (
		<section className="chart-panel store-distribution">
			<div className="section-title">
				<div>
					<h2>Contatos por loja</h2>
					<p>Solicitações no período</p>
				</div>
			</div>
			{total === 0 ? (
				<p className="empty-copy">Ainda não há contatos neste período.</p>
			) : (
				<ul>
					{Participants.map((p) => {
						const count = contacts.filter((c) => c.storeId === p.id).length;
						return (
							<li key={p.id}>
								<div>
									<span>{p.store}</span>
									<strong>{count}</strong>
								</div>
								<meter
									min={0}
									max={total}
									value={count}
									aria-label={`${p.store}: ${count} de ${total} solicitações`}
								/>
								<small>{Math.round((count / total) * 100)}% dos contatos</small>
							</li>
						);
					})}
				</ul>
			)}
		</section>
	);
}
export { StoreChart };
