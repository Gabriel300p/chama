import { ArrowRight, CheckCircle2, Inbox } from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button";
import type { Pair, PrototypeContact } from "../../domain/contracts";
import { ContactDrawer } from "../ContactDrawer";
import { CourierContact } from "../CourierContact";

function CourierContent({
	pair,
	contacts,
	sessionId,
	unavailable,
}: {
	pair: Pair;
	contacts: PrototypeContact[];
	sessionId: string;
	unavailable: boolean;
}) {
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [completedId, setCompletedId] = useState<string | null>(null);
	const [seen, setSeen] = useState(() => contacts.map((item) => item.id));
	const pending = contacts
		.filter((item) => item.status === "pendente")
		.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	const selected =
		contacts.find((item) => item.id === selectedId) ?? pending[0];
	const newCount = contacts.filter((item) => !seen.includes(item.id)).length;
	const choose = (id: string) => {
		setSelectedId(id);
		setCompletedId(null);
		setSeen(contacts.map((item) => item.id));
	};
	const next = pending.find((item) => item.id !== completedId);
	return (
		<>
			<div className="courier-intro">
				<p className="eyebrow">{pair.storeName}</p>
				<h1>Olá, {pair.courierName.split(" ")[0]}.</h1>
				<p>
					{pending.length
						? "A loja está esperando seu retorno."
						: "Seus contatos estão em dia."}
				</p>
			</div>
			{newCount > 0 && (
				<div className="new-contacts" aria-live="polite">
					{newCount}{" "}
					{newCount === 1
						? "novo contato na lista. Sua leitura continua aqui."
						: "novos contatos na lista. Sua leitura continua aqui."}
				</div>
			)}
			{completedId && selected?.id === completedId ? (
				<section
					id="confirmation-result"
					className="completion-panel"
					tabIndex={-1}
				>
					<CheckCircle2 size={38} aria-hidden="true" />
					<p className="eyebrow">CONVERSA CONFIRMADA</p>
					<h2>Tudo certo com este contato.</h2>
					<p>
						A loja já pode ver a confirmação da referência {selected.reference}.
					</p>
					{next ? (
						<Button onClick={() => choose(next.id)}>
							Ver próxima pendência <ArrowRight aria-hidden="true" />
						</Button>
					) : (
						<p>Você não tem outros retornos pendentes.</p>
					)}
				</section>
			) : selected ? (
				<CourierContact
					contact={selected}
					sessionId={sessionId}
					unavailable={unavailable}
					completed={() => {
						setSelectedId(selected.id);
						setCompletedId(selected.id);
					}}
				/>
			) : (
				<section className="empty-courier">
					<Inbox size={36} aria-hidden="true" />
					<h2>Nenhum retorno pendente.</h2>
					<p>
						Quando a loja solicitar contato, o contexto aparece aqui. As
						conversas confirmadas continuam na lista.
					</p>
				</section>
			)}
			<ContactDrawer
				contacts={contacts}
				selectedId={selected?.id}
				choose={choose}
				acknowledge={() => setSeen(contacts.map((item) => item.id))}
			/>
		</>
	);
}
export { CourierContent };
