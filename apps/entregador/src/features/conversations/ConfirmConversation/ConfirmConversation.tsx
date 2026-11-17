import type { Contact } from "@chama/domain";
import { SwipeToConfirm } from "@chama/ui";
import { useState } from "react";
import { RecordReturnDrawer } from "./RecordReturnDrawer";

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
	const [draft, setDraft] = useState<Contact | null>(null);
	return (
		<>
			<SwipeToConfirm
				className={
					'courier-confirm min-w-0 [&_.stc-track]:shadow-[inset_0_1px_#ffffff0d] [&_.stc-knob]:shadow-[0_4px_12px_#0004,_inset_0_1px_#ffffff1a] [&_.stc-fill-mask]:opacity-0 [&_.stc-track[data-dragging]]:bg-[#142622] [&_.stc-track[data-dragging]_.stc-fill-mask]:opacity-100 [&_.stc-track[data-dragging]_.stc-knob]:bg-(--brand-teal) [&_.stc-track[data-dragging]_.stc-knob]:text-(--brand-cream) [&_.stc-label]:pl-14 [&_.stc-track[data-armed]_.stc-label]:pl-14 [&[data-state="error"]_.stc-label]:pl-14 [&_.stc-label]:pr-2 [&_.stc-track[data-armed]_.stc-label]:pr-2 [&[data-state="error"]_.stc-label]:pr-2 [&_.stc-track[data-armed]_.stc-label]:text-size-caption [&[data-state="error"]_.stc-label]:text-size-caption'
				}
				mode="trigger"
				label="Registrar retorno"
				doneLabel="Conversa confirmada"
				errorLabel="Não foi possível confirmar. Tente novamente."
				color="var(--surface-hover)"
				threshold={0.9}
				disabled={disabled}
				ariaLabel={`Registrar resultado do contato do pedido ${contact.reference}. Deslize até o fim, toque duas vezes ou pressione Enter para abrir o formulário.`}
				onConfirm={() => {
					setDraft(contact);
					onBusy(true);
				}}
			/>
			{draft && (
				<RecordReturnDrawer
					contact={draft}
					close={() => {
						setDraft(null);
						onBusy(false);
					}}
					completed={completed}
				/>
			)}
		</>
	);
}
export { ConfirmConversation };
