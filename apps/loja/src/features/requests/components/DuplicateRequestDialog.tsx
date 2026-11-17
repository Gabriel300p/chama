import { Button, Modal } from "@chama/ui/primitives";

interface DuplicateRequestDialogProps {
	existingId?: string;
	close: () => void;
	consult: (id: string) => void;
	resend: () => void;
}
function DuplicateRequestDialog({
	existingId,
	close,
	consult,
	resend,
}: DuplicateRequestDialogProps) {
	return (
		<Modal
			open={Boolean(existingId)}
			onOpenChange={(open) => {
				if (!open) close();
			}}
			title="Já existe uma solicitação pendente"
			description="Você pode consultar o contato ou enviar uma nova solicitação com este contexto."
		>
			<div
				className={
					"flex justify-end gap-2.5 mt-6 flex-wrap [&_button]:text-size-sm dialog-actions max-760:flex-col-reverse max-760:[&_button]:w-full"
				}
			>
				<Button variant="ghost" onClick={close}>
					Voltar
				</Button>
				<Button
					variant="outline"
					onClick={() => {
						if (existingId) consult(existingId);
					}}
				>
					Consultar contato
				</Button>
				<Button variant="brand" onClick={resend}>
					Enviar novamente
				</Button>
			</div>
		</Modal>
	);
}
export { DuplicateRequestDialog };
