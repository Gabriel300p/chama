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
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
			<div className={"docs-demo-controls flex flex-wrap gap-5 mb-6"}>
				<label className={"docs-check [&_input]:w-4.5 [&_input]:h-4.5"}>
					<input
						type="checkbox"
						checked={confirmed}
						onChange={(e) => setConfirmed(e.target.checked)}
					/>
					Conversa confirmada
				</label>
				<label className={"docs-check [&_input]:w-4.5 [&_input]:h-4.5"}>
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
