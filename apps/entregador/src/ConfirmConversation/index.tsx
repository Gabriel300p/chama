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
			className="courier-confirm"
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
