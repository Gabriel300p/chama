import { Clock3, Phone, Store } from "lucide-react";
import { Button } from "#/components/ui/button";
import { formatPhone } from "#/domain/chama/format";
import type { PrototypeContact } from "../../domain/contracts";
import { ConfirmConversation } from "../ConfirmConversation";
import { ContactStatus } from "../ContactStatus";

function CourierContact({
	contact,
	sessionId,
	unavailable,
	completed,
}: {
	contact: PrototypeContact;
	sessionId: string;
	unavailable: boolean;
	completed: () => void;
}) {
	const minutes = Math.max(
		0,
		Math.floor((Date.now() - Date.parse(contact.createdAt)) / 60000),
	);
	const attended = contact.status === "atendida";
	return (
		<article
			className="courier-contact"
			aria-label={`Contato ${contact.reference}`}
		>
			<div className="contact-topline">
				<ContactStatus status={contact.status} />
				{!attended && (
					<span className="waiting-time">
						<Clock3 size={14} aria-hidden="true" />
						{minutes === 0 ? "Agora" : `Há ${minutes} min`}
					</span>
				)}
			</div>
			<p className="store-label">
				<Store size={17} aria-hidden="true" />
				{contact.storeName}
			</p>
			<h2>Referência {contact.reference}</h2>
			<p className="contact-message">{contact.message}</p>
			{contact.contactName && (
				<p className="contact-person">Fale com {contact.contactName}</p>
			)}
			<div className="phone-block">
				<span>Telefone para retorno</span>
				<strong>{formatPhone(contact.phone)}</strong>
			</div>
			{!attended && (
				<div className="contact-actions">
					<Button asChild className="full-width">
						<a href={`tel:+55${contact.phone}`}>
							<Phone aria-hidden="true" />
							Ligar para a loja
						</a>
					</Button>
					<ConfirmConversation
						key={contact.id}
						contact={contact}
						sessionId={sessionId}
						disabled={unavailable}
						completed={completed}
					/>
					<p>Depois de conversar, confirme o contato aqui.</p>
				</div>
			)}
			{attended && (
				<p className="attended-caption">
					O entregador confirmou a conversa. Este contato fica no histórico.
				</p>
			)}
		</article>
	);
}
export { CourierContact };
