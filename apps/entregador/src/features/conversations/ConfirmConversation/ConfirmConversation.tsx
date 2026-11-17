import { useConfirmContact } from "@chama/data";
import type { Contact } from "@chama/domain";
import { SwipeToConfirm } from "@chama/ui";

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
	const mutation = useConfirmContact();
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
					await mutation.mutateAsync({
						id: contact.id,
						courierId: contact.courierId,
					});
				} catch (error) {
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
