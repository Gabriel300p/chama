import { Button } from "@chama/ui/button";
import { ContactDetail } from "@chama/ui/contact-detail";

import { useState } from "react";

const sample = {
	id: "DEMO-042",
	reference: "042",
	message:
		"Pode ligar para combinar o retorno? O contexto está reunido neste exemplo.",
	store: "Loja de exemplo",
	courier: "Entregador de exemplo",
	phone: "(11) 0000-0000",
	contactName: "Joana",
	events: [
		{
			kind: "created" as const,
			at: "2026-11-16T12:00:00Z",
			actor: "Loja de exemplo",
		},
		{
			kind: "notified" as const,
			at: "2026-11-16T12:00:02Z",
			actor: "Serviço demonstrativo",
		},
	],
};
export function ContactDemo() {
	const [open, setOpen] = useState(false);
	const [confirmed, setConfirmed] = useState(false);
	const [long, setLong] = useState(false);
	const contact = {
		...sample,
		status: confirmed ? ("attended" as const) : ("pending" as const),
		message: long ? Array(18).fill(sample.message).join("\n") : sample.message,
		events: confirmed
			? [
					...sample.events,
					{
						kind: "confirmed" as const,
						at: "2026-11-16T12:04:00Z",
						actor: sample.courier,
					},
				]
			: sample.events,
	};
	return (
		<div className="docs-component-demo">
			<div className="docs-demo-controls">
				<label className="docs-check">
					<input
						type="checkbox"
						checked={confirmed}
						onChange={(e) => setConfirmed(e.target.checked)}
					/>
					Conversa confirmada
				</label>
				<label className="docs-check">
					<input
						type="checkbox"
						checked={long}
						onChange={(e) => setLong(e.target.checked)}
					/>
					Mensagem longa
				</label>
			</div>
			<Button type="button" onClick={() => setOpen(true)}>
				Mostrar detalhe de exemplo
			</Button>
			<ContactDetail
				contact={open ? contact : undefined}
				close={() => setOpen(false)}
			/>
		</div>
	);
}
