import { type Contact, formatPhone } from "@chama/domain";
import { Status } from "@chama/ui/composites";
import { Modal } from "@chama/ui/primitives";
import { PhoneIcon } from "@phosphor-icons/react";
import { RequestActivity } from "./RequestActivity";
import { Styles } from "./styles";

function RequestDetails({
	contact,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
	const restoreFocus = (opener: HTMLElement | null) => {
		if (
			opener?.isConnected &&
			document.getElementById("content")?.contains(opener)
		) {
			opener.focus();
			return;
		}
		const field = document.querySelector<HTMLInputElement>(
			'input[name="reference"]',
		);
		(field ?? document.getElementById("content"))?.focus();
	};
	return (
		<Modal
			open={Boolean(contact)}
			onOpenChange={(open) => {
				if (!open) close();
			}}
			title={`Pedido ${contact?.reference ?? ""}`}
			description={contact?.store ?? ""}
			restoreFocus={restoreFocus}
		>
			{contact && (
				<div className={Styles.content}>
					<Status status={contact.status} />
					<p className={`${Styles.message} detail-message`}>
						{contact.message}
					</p>
					<dl className={Styles.data}>
						<div>
							<dt className={Styles.label}>Contato da loja</dt>
							<dd className={Styles.value}>
								{contact.contactName || contact.store}
							</dd>
						</div>
						<div>
							<dt className={Styles.label}>Telefone para retorno</dt>
							<dd className={Styles.value}>
								<PhoneIcon size={18} aria-hidden="true" />
								{formatPhone(contact.phone.replace(/\D/g, ""))}
							</dd>
						</div>
						<div>
							<dt className={Styles.label}>Entregador</dt>
							<dd className={Styles.value}>{contact.courier}</dd>
						</div>
					</dl>
					<RequestActivity events={contact.events} />
				</div>
			)}
		</Modal>
	);
}
export { RequestDetails };
