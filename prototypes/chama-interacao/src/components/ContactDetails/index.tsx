import { X } from "lucide-react";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "#/components/ui/dialog";
import { formatPhone } from "#/domain/chama/format";
import type { PrototypeContact } from "../../domain/contracts";
import { ContactStatus } from "../ContactStatus";

function ContactDetails({
	contact,
	close,
	opener,
}: {
	contact: PrototypeContact | undefined;
	close: () => void;
	opener: HTMLElement | null;
}) {
	return (
		<Dialog
			open={Boolean(contact)}
			onOpenChange={(open) => {
				if (!open) close();
			}}
		>
			<DialogContent
				showCloseButton={false}
				onCloseAutoFocus={(event) => {
					if (opener?.isConnected) {
						event.preventDefault();
						opener.focus();
					}
				}}
			>
				<DialogHeader>
					<DialogTitle>Referência {contact?.reference}</DialogTitle>
					<DialogDescription>
						{contact?.code} · {contact?.storeName}
					</DialogDescription>
				</DialogHeader>
				<DialogClose asChild>
					<Button
						className="dialog-close"
						variant="ghost"
						size="icon"
						aria-label="Fechar detalhe"
					>
						<X aria-hidden="true" />
					</Button>
				</DialogClose>
				{contact && (
					<>
						<ContactStatus status={contact.status} />
						<p className="contact-message">{contact.message}</p>
						<dl className="details-grid">
							<div>
								<dt>Telefone para retorno</dt>
								<dd>{formatPhone(contact.phone)}</dd>
							</div>
							{contact.contactName && (
								<div>
									<dt>Contato na loja</dt>
									<dd>{contact.contactName}</dd>
								</div>
							)}
							<div>
								<dt>Entregador responsável</dt>
								<dd>{contact.driverName}</dd>
							</div>
							<div>
								<dt>Solicitado às</dt>
								<dd>
									{new Date(contact.createdAt).toLocaleTimeString("pt-BR", {
										hour: "2-digit",
										minute: "2-digit",
									})}
								</dd>
							</div>
							{contact.attendedAt && (
								<div>
									<dt>Conversa confirmada às</dt>
									<dd>
										{new Date(contact.attendedAt).toLocaleTimeString("pt-BR", {
											hour: "2-digit",
											minute: "2-digit",
										})}
									</dd>
								</div>
							)}
						</dl>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
export { ContactDetails };
