import { ArrowUpRight, Inbox } from "lucide-react";
import { Button } from "#/components/ui/button";
import type { PrototypeContact } from "../../domain/contracts";
import { ContactStatus } from "../ContactStatus";

function StoreTracking({
	contacts,
	loading,
	failed,
	open,
}: {
	contacts: PrototypeContact[];
	loading: boolean;
	failed: boolean;
	open: (id: string, element: HTMLElement) => void;
}) {
	const sorted = [...contacts].sort((a, b) =>
		b.createdAt.localeCompare(a.createdAt),
	);
	const pending = contacts.filter((item) => item.status === "pendente").length;
	return (
		<aside className="tracking-panel" aria-labelledby="tracking-title">
			<div className="tracking-heading">
				<div>
					<p className="eyebrow">ACOMPANHAMENTO</p>
					<h2 id="tracking-title">Seus contatos</h2>
				</div>
				{!failed && <span className="count-label">{pending} aguardando</span>}
			</div>
			{failed ? (
				<div className="empty-state">
					<h3>Contatos indisponíveis.</h3>
					<p>
						Não conseguimos consultar esta lista. Use “Tentar novamente” acima.
					</p>
				</div>
			) : loading && !contacts.length ? (
				<p className="empty-state" aria-live="polite">
					Consultando os contatos…
				</p>
			) : !contacts.length ? (
				<div className="empty-state">
					<Inbox size={30} aria-hidden="true" />
					<h3>Seus pedidos de retorno ficam aqui.</h3>
					<p>Depois de enviar, acompanhe a situação sem sair desta página.</p>
				</div>
			) : (
				<ul className="tracking-list">
					{sorted.map((contact) => (
						<li key={contact.id}>
							<Button
								id={`contact-${contact.id}`}
								variant="ghost"
								className="tracking-item"
								onClick={(event) => open(contact.id, event.currentTarget)}
							>
								<div className="tracking-item-top">
									<strong>Referência {contact.reference}</strong>
									<ArrowUpRight size={17} aria-hidden="true" />
								</div>
								<ContactStatus status={contact.status} />
								<p>{contact.message}</p>
								<span className="item-meta">
									{contact.code} ·{" "}
									{new Date(contact.createdAt).toLocaleTimeString("pt-BR", {
										hour: "2-digit",
										minute: "2-digit",
									})}
								</span>
							</Button>
						</li>
					))}
				</ul>
			)}
			<p className="tracking-help">
				“Conversa confirmada” significa que o entregador informou que já falou
				com a loja.
			</p>
		</aside>
	);
}
export { StoreTracking };
