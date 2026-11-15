import { Check, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "#/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "#/components/ui/dialog";
import type { PrototypeContact } from "../../domain/contracts";
import { useAttendContact } from "../../hooks/useAttendContact";
import { errorMessage } from "../../services/PrototypeService";

function ConfirmConversation({
	contact,
	sessionId,
	disabled,
	completed,
}: {
	contact: PrototypeContact;
	sessionId: string;
	disabled: boolean;
	completed: () => void;
}) {
	const [open, setOpen] = useState(false);
	const mutation = useAttendContact();
	return (
		<Dialog
			open={open}
			onOpenChange={(value) => {
				if (mutation.isPending) return;
				setOpen(value);
				if (value) mutation.reset();
			}}
		>
			<DialogTrigger asChild>
				<Button variant="outline" disabled={disabled} className="full-width">
					<Check aria-hidden="true" />
					Já conversei
				</Button>
			</DialogTrigger>
			<DialogContent
				showCloseButton={false}
				onCloseAutoFocus={(event) => {
					const result = document.getElementById("confirmation-result");
					if (result) {
						event.preventDefault();
						result.focus();
					}
				}}
			>
				<DialogHeader>
					<DialogTitle>Você já conversou com a loja?</DialogTitle>
					<DialogDescription>
						Confirme somente se a conversa sobre a referência{" "}
						{contact.reference} aconteceu. Abrir o discador não confirma esse
						contato.
					</DialogDescription>
				</DialogHeader>
				{mutation.isError && (
					<div className="notice" role="alert">
						{errorMessage(mutation.error)}
					</div>
				)}
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline" disabled={mutation.isPending}>
							Ainda não
						</Button>
					</DialogClose>
					<Button
						disabled={mutation.isPending || disabled}
						onClick={() =>
							mutation.mutate(
								{ id: contact.id, courierId: contact.courierId, sessionId },
								{
									onSuccess: () => {
										setOpen(false);
										completed();
									},
								},
							)
						}
					>
						{mutation.isPending && (
							<LoaderCircle className="animate-spin" aria-hidden="true" />
						)}
						{mutation.isPending ? "Confirmando…" : "Sim, já conversei"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
export { ConfirmConversation };
