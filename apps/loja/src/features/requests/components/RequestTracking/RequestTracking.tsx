import { type Contact, contactStatusLabel } from "@chama/domain";
import { Button } from "@chama/ui/button";
import { RequestContact } from "../RequestContact";
import { ReviewParticipants } from "../ReviewParticipants";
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
			<div>
				<h2
					id="tracking-title"
					data-panel-heading
					tabIndex={-1}
					className="font-display text-2xl font-medium tracking-tight"
				>
					Pedido {contact.reference}
				</h2>
				<output className="mt-3 inline-flex rounded-full bg-secondary px-3 py-2 text-xs font-semibold">
					{contactStatusLabel(contact)}
				</output>
				<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
					{contact.status === "awaiting_store"
						? `${contact.courier} confirmou a conversa. A decisão final é da Loja.`
						: contact.status === "pending"
							? `Aguardando o retorno de ${contact.courier}.`
							: contact.closureKind === "automatic"
								? "A Loja não confirmou em 24 horas. O sistema encerrou a solicitação por prazo."
								: contact.closureKind === "store_confirmed"
									? "A Loja confirmou que não precisa de outro retorno."
									: contact.closureKind === "store_dismissed"
										? "A Loja dispensou o retorno antes da confirmação do entregador."
										: "Encerramento preservado do fluxo anterior; não representa aceite da Loja."}
				</p>
			</div>
			<div className="grid gap-3 rounded-2xl bg-secondary/35 p-5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h3 className="text-xs font-semibold text-muted-foreground">
						Sua mensagem
					</h3>
					<RequestContact data={contact} />
				</div>
				<p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
					{contact.message}
				</p>
			</div>
			<ReviewParticipants pair={contact} />
			{contact.status === "awaiting_store" && contact.storeReviewDeadlineAt && (
				<p className="text-sm text-muted-foreground">
					Avaliação até{" "}
					{new Date(contact.storeReviewDeadlineAt).toLocaleString("pt-BR", {
						timeZone: "America/Sao_Paulo",
					})}{" "}
					· horário de Brasília.
				</p>
			)}
			<StoreDecision
				key={`${contact.operationSessionId}:${contact.id}`}
				contact={contact}
			/>
			<RequestActivity events={contact.events} />
			<Button
				type="button"
				variant="secondary"
				className="min-h-12 w-full"
				onClick={create}
			>
				Nova solicitação
			</Button>
		</section>
	);
}
export { RequestTracking };
