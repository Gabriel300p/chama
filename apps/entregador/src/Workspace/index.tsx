import type { Contact, Participant } from "@chama/domain";
import { Button, Feedback, StateTransition } from "@chama/ui";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { ContactFocus } from "../ContactFocus";
import { ContactSheet } from "../ContactSheet";

function Workspace({
	contacts,
	pair,
}: {
	contacts: Contact[];
	pair: Participant;
}) {
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [completedId, setCompletedId] = useState<string | null>(null);
	const [seen, setSeen] = useState(() => contacts.map((c) => c.id));
	const pending = contacts
		.filter((c) => c.status === "pending")
		.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	const selected = contacts.find((c) => c.id === selectedId) ?? pending[0];
	const next = pending.find((c) => c.id !== selected?.id);
	const newCount = contacts.filter((c) => !seen.includes(c.id)).length;
	const choose = (id: string) => {
		setSelectedId(id);
		setCompletedId(null);
		setSeen(contacts.map((c) => c.id));
		document
			.getElementById("contact-start")
			?.scrollIntoView({ block: "start" });
	};
	return (
		<>
			<main className="courier-main" id="content">
				<div id="contact-start" />
				{newCount > 0 && (
					<p className="incoming-note" aria-live="polite">
						Chegou mais {newCount === 1 ? "um contato" : `${newCount} contatos`}
						. Veja na lista abaixo.
					</p>
				)}
				{selected ? (
					<StateTransition identity={selected.id}>
						<ContactFocus
							key={selected.id}
							contact={selected}
							completed={completedId === selected.id}
							onComplete={() => {
								setSelectedId(selected.id);
								setCompletedId(selected.id);
							}}
						/>
						{completedId && next && (
							<Button
								variant="ghost"
								className="next-contact"
								onClick={() => choose(next.id)}
							>
								Próximo contato <ArrowRightIcon aria-hidden="true" />
							</Button>
						)}
					</StateTransition>
				) : (
					<div className="courier-empty">
						<h1>Tudo em dia, {pair.courier.split(" ")[0]}!</h1>
						<Feedback empty="Nenhum retorno pendente" />
					</div>
				)}
			</main>
			<ContactSheet
				contacts={contacts}
				selectedId={selected?.id}
				choose={choose}
			/>
		</>
	);
}
export { Workspace };
