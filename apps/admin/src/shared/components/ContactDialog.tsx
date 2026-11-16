import { type Contact, formatPhone, Participants } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import { XIcon } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { useRef } from "react";
import { dateTime } from "../format";
import { ContactStatus } from "./ContactStatus";
import { sectionHeading } from "./styles";

const labels = {
	created: "Solicitação registrada",
	notified: "Aviso interno simulado",
	confirmed: "Conversa confirmada",
};
function ContactDialog({
	contact,
	close,
}: {
	contact?: Contact;
	close: () => void;
}) {
	const opener = useRef<HTMLElement | null>(null);
	const pair = Participants.find(
		(participant) => participant.id === contact?.storeId,
	);
	return (
		<Dialog.Root
			open={Boolean(contact)}
			onOpenChange={(open) => {
				if (!open) close();
			}}
		>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out" />
				<Dialog.Content
					className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[min(600px,calc(100%-32px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl bg-card p-6 text-foreground shadow-2xl sm:p-8"
					onOpenAutoFocus={() => {
						opener.current =
							document.activeElement instanceof HTMLElement
								? document.activeElement
								: null;
					}}
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						if (opener.current?.isConnected) opener.current.focus();
					}}
				>
					<div className="mb-6 flex items-start justify-between gap-4">
						<div>
							<Dialog.Title className="font-display text-2xl font-[550]">
								Pedido {contact?.reference}
							</Dialog.Title>
							<Dialog.Description className="mt-2 text-sm text-muted-foreground">
								{contact?.store} · {contact?.id}
							</Dialog.Description>
						</div>
						<Dialog.Close asChild>
							<Button
								variant="ghost"
								size="icon"
								className="min-h-12 min-w-12"
								aria-label="Fechar"
							>
								<XIcon />
							</Button>
						</Dialog.Close>
					</div>
					{contact && (
						<>
							<ContactStatus status={contact.status} />
							<p className="my-6 whitespace-pre-wrap text-base leading-relaxed">
								{contact.message}
							</p>
							<dl className="grid gap-5 rounded-xl bg-secondary/70 p-5 text-sm sm:grid-cols-2">
								{[
									["Contato da loja", contact.contactName || contact.store],
									["Telefone para retorno", formatPhone(contact.phone)],
									["Entregador", contact.courier],
									[
										"Telefone interno do entregador",
										pair ? formatPhone(pair.internalPhone) : "Não informado",
									],
								].map(([label, value]) => (
									<div key={label}>
										<dt className="text-xs text-muted-foreground">{label}</dt>
										<dd className="m-0 mt-1 font-medium">{value}</dd>
									</div>
								))}
							</dl>
							<h3 className={`${sectionHeading} mb-4 mt-7`}>
								Atividade do contato
							</h3>
							<ol className="space-y-5">
								{contact.events.map((event) => (
									<li
										key={`${event.kind}-${event.at}`}
										className="flex items-start gap-3"
									>
										<span className="mt-1.5 size-2 shrink-0 rounded-full bg-muted-foreground" />
										<div className="flex-1 text-sm">
											<strong className="font-medium">
												{labels[event.kind]}
											</strong>
											<p className="mt-1 text-xs text-muted-foreground">
												{event.actor}
											</p>
											<time
												dateTime={event.at}
												className="mt-1 block text-xs text-muted-foreground"
											>
												{dateTime(event.at)}
											</time>
										</div>
									</li>
								))}
							</ol>
						</>
					)}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
export { ContactDialog };
