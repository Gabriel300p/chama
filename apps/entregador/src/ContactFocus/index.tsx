import { type Contact, formatPhone, minutesWaiting } from "@chama/domain";
import { Button } from "@chama/ui";
import { CheckCircleIcon, ClockIcon, PhoneIcon } from "@phosphor-icons/react";
import { ConfirmConversation } from "../ConfirmConversation";

function ContactFocus({
	contact,
	completed,
	onComplete,
}: {
	contact: Contact;
	completed: boolean;
	onComplete: () => void;
}) {
	const attended = contact.status === "attended";
	return (
		<article
			className="focus-card"
			aria-label={`Contato do pedido ${contact.reference}`}
		>
			<div className="focus-top">
				<span>{contact.store}</span>
				{!attended && (
					<span className="wait-time">
						<ClockIcon size={16} aria-hidden="true" />
						Há {minutesWaiting(contact)} min
					</span>
				)}
			</div>
			<h1>Pedido {contact.reference}</h1>
			<p className="focus-message">{contact.message}</p>
			<div className="caller-line">
				<span>
					Falar com <strong>{contact.contactName || "a equipe da loja"}</strong>
				</span>
				<span>{formatPhone(contact.phone)}</span>
			</div>
			{attended ? (
				<div
					className="confirmation-result"
					tabIndex={-1}
					ref={(node) => {
						if (completed) node?.focus();
					}}
				>
					<CheckCircleIcon size={24} aria-hidden="true" />
					<div>
						<strong>Conversa confirmada!</strong>
						<p>
							{completed
								? "Valeu pelo retorno."
								: "Este contato já foi atendido."}
						</p>
					</div>
				</div>
			) : (
				<div className="courier-actions">
					<Button asChild size="lg">
						<a href={`tel:+55${contact.phone}`}>
							<PhoneIcon size={22} aria-hidden="true" />
							Ligar para a loja
						</a>
					</Button>
					<ConfirmConversation contact={contact} completed={onComplete} />
				</div>
			)}
		</article>
	);
}
export { ContactFocus };
