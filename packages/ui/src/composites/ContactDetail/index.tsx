import {
	BellRingingIcon,
	CheckCircleIcon,
	PaperPlaneTiltIcon,
	PhoneIcon,
} from "@phosphor-icons/react";
import { Modal } from "../../primitives/Modal";
import { Status } from "../Status";

interface DetailContact {
	id: string;
	reference: string;
	message: string;
	store: string;
	courier: string;
	phone: string;
	contactName: string;
	status: "pending" | "attended";
	events: {
		kind: "created" | "notified" | "confirmed";
		at: string;
		actor: string;
	}[];
}
const EventLabels = {
	created: "Solicitação registrada",
	notified: "Aviso interno simulado",
	confirmed: "Conversa confirmada",
};
const EventIcons = {
	created: PaperPlaneTiltIcon,
	notified: BellRingingIcon,
	confirmed: CheckCircleIcon,
};
function ContactDetail({
	contact,
	close,
	internalPhone,
}: {
	contact?: DetailContact;
	close: () => void;
	internalPhone?: string;
}) {
	return (
		<Modal
			open={Boolean(contact)}
			onOpenChange={(value) => {
				if (!value) close();
			}}
			title={`Pedido ${contact?.reference ?? ""}`}
			description={contact ? `${contact.id} · ${contact.store}` : ""}
		>
			{contact && (
				<>
					<Status status={contact.status} />
					<p className="detail-message">{contact.message}</p>
					<dl className="detail-data">
						<div>
							<dt>Contato da loja</dt>
							<dd>{contact.contactName || contact.store}</dd>
						</div>
						<div>
							<dt>Telefone para retorno</dt>
							<dd>
								<PhoneIcon />
								{contact.phone}
							</dd>
						</div>
						<div>
							<dt>Entregador</dt>
							<dd>{contact.courier}</dd>
						</div>
						{internalPhone && (
							<div>
								<dt>Telefone interno do entregador</dt>
								<dd>{internalPhone}</dd>
							</div>
						)}
					</dl>
					<h3 className="detail-history-title">Atividade do contato</h3>
					<ol className="timeline">
						{contact.events.map((event) => {
							const Icon = EventIcons[event.kind];
							return (
								<li key={event.kind}>
									<span className="timeline-icon">
										<Icon size={18} />
									</span>
									<div>
										<strong>{EventLabels[event.kind]}</strong>
										<p>{event.actor}</p>
									</div>
									<time>
										{new Date(event.at).toLocaleTimeString("pt-BR", {
											timeZone: "America/Sao_Paulo",
											hour: "2-digit",
											minute: "2-digit",
										})}
									</time>
								</li>
							);
						})}
					</ol>
				</>
			)}
		</Modal>
	);
}
export { ContactDetail };
