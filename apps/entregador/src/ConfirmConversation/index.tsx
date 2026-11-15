import { useConfirmContact } from "@chama/demo";
import type { Contact } from "@chama/domain";
import { Button, Modal } from "@chama/ui";
import { CheckIcon } from "@phosphor-icons/react";
import { useState } from "react";

function ConfirmConversation({
	contact,
	completed,
}: {
	contact: Contact;
	completed: () => void;
}) {
	const [open, setOpen] = useState(false);
	const mutation = useConfirmContact();
	return (
		<>
			<Button
				variant="outline"
				className="confirm-trigger"
				onClick={() => {
					mutation.reset();
					setOpen(true);
				}}
			>
				<CheckIcon size={19} />
				Já falei com a loja
			</Button>
			<Modal
				open={open}
				onOpenChange={(value) => {
					if (!mutation.isPending) setOpen(value);
				}}
				title="Já conseguiu falar com a loja?"
				description={`Confirme que a conversa sobre o pedido ${contact.reference} aconteceu.`}
			>
				{mutation.isError && (
					<p role="alert" className="error-banner">
						{mutation.error.message}
					</p>
				)}
				<div className="dialog-actions">
					<Button
						variant="outline"
						disabled={mutation.isPending}
						onClick={() => setOpen(false)}
					>
						Ainda não
					</Button>
					<Button
						disabled={mutation.isPending}
						onClick={() =>
							mutation.mutate(
								{ id: contact.id, courierId: contact.courierId },
								{
									onSuccess: () => {
										setOpen(false);
										completed();
									},
								},
							)
						}
					>
						{mutation.isPending ? "Confirmando…" : "Sim, já falei"}
					</Button>
				</div>
			</Modal>
		</>
	);
}
export { ConfirmConversation };
