import { useConfirmReturn, useRefreshContacts } from "@chama/data";
import type { Contact } from "@chama/domain";
import { ContactServiceError } from "@chama/domain";
import { SwipeToConfirm } from "@chama/ui";
import { useRef } from "react";

function ConfirmConversation({
	contact,
	completed,
	onBusy,
	disabled = false,
}: {
	contact: Contact;
	completed: () => void;
	onBusy: (busy: boolean) => void;
	disabled?: boolean;
}) {
	const mutation = useConfirmReturn();
	const refresh = useRefreshContacts();
	const operation = useRef<{ id: string; contact: Contact } | null>(null);
	const uncertain = useRef(false);
	return (
		<SwipeToConfirm
			className={
				'courier-confirm min-w-0 [&_.stc-track]:shadow-[inset_0_1px_#ffffff0d] [&_.stc-knob]:shadow-[0_4px_12px_#0004,_inset_0_1px_#ffffff1a] [&_.stc-fill-mask]:opacity-0 [&_.stc-track[data-dragging]]:bg-[#142622] [&_.stc-track[data-dragging]_.stc-fill-mask]:opacity-100 [&_.stc-track[data-dragging]_.stc-knob]:bg-(--brand-teal) [&_.stc-track[data-dragging]_.stc-knob]:text-(--brand-cream) [&_.stc-label]:pl-14 [&_.stc-track[data-armed]_.stc-label]:pl-14 [&[data-state="error"]_.stc-label]:pl-14 [&_.stc-label]:pr-2 [&_.stc-track[data-armed]_.stc-label]:pr-2 [&[data-state="error"]_.stc-label]:pr-2 [&_.stc-track[data-armed]_.stc-label]:text-size-caption [&[data-state="error"]_.stc-label]:text-size-caption'
			}
			label="Deslize para confirmar"
			doneLabel="Conversa confirmada"
			errorLabel="Não foi possível confirmar. Tente novamente."
			color="var(--surface-hover)"
			threshold={0.9}
			disabled={disabled}
			ariaLabel={`Confirmar conversa do pedido ${contact.reference}. Deslize até o fim, toque duas vezes ou pressione Enter.`}
			onConfirm={async () => {
				onBusy(true);
				try {
					if (uncertain.current) {
						const current = (await refresh()).find((c) => c.id === contact.id);
						if (
							current?.events.some(
								(event) => event.operationId === operation.current?.id,
							)
						) {
							uncertain.current = false;
							return;
						}
						if (
							!current ||
							current.version !== operation.current?.contact.version ||
							current.operationSessionId !==
								operation.current?.contact.operationSessionId
						)
							throw new ContactServiceError(
								"O contato mudou. Confira a situação atual.",
								undefined,
								"stale_contact",
							);
						uncertain.current = false;
					}
					operation.current ??= { id: crypto.randomUUID(), contact };
					await mutation.mutateAsync({
						id: contact.id,
						data: {
							courierId: operation.current.contact.courierId,
							expectedVersion: operation.current.contact.version,
							sessionId: operation.current.contact.operationSessionId,
							operationId: operation.current.id,
						},
					});
				} catch (error) {
					uncertain.current =
						error instanceof ContactServiceError &&
						error.code === "unavailable";
					if (!uncertain.current) operation.current = null;
					onBusy(false);
					throw error;
				}
			}}
			onDone={() => {
				completed();
				onBusy(false);
			}}
		/>
	);
}
export { ConfirmConversation };
