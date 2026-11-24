import type { Contact } from "@chama/domain";
import { RequestAction } from "../RequestAction";
import { RequestContact } from "../RequestContact";
import { RequestStatus } from "../RequestStatus";
import { StoreDecision } from "../StoreDecision";
import { RequestActivity } from "./RequestActivity";

function RequestTracking({
	contact,
	create,
}: {
	contact: Contact;
	create: () => void;
}) {
	return (
		<section aria-labelledby="tracking-title" className="grid gap-6">
			<StoreDecision
				key={`${contact.operationSessionId}:${contact.id}`}
				contact={contact}
				renderHeader={(action) => (
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
							<h2
								id="tracking-title"
								data-panel-heading
								tabIndex={-1}
								className="break-words font-display text-2xl font-medium tracking-tight"
							>
								Pedido {contact.reference}
							</h2>
							<RequestStatus contact={contact} />
						</div>
						{action}
					</div>
				)}
			>
				<div className="grid gap-4 rounded-2xl bg-secondary/35 p-5">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<h3 className="text-sm font-semibold leading-6">Sua mensagem</h3>
						<RequestContact data={contact} />
					</div>
					<p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
						{contact.message}
					</p>
				</div>
			</StoreDecision>
			<RequestActivity contact={contact} />
			<RequestAction type="button" state="new" onClick={create} />
		</section>
	);
}
export { RequestTracking };
