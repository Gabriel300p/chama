import { Button } from "@chama/ui/primitives";
import { DialogFrame } from "../../../shared/components/DialogFrame";

function UnsavedChangesDialog({
	open,
	stay,
	leave,
}: {
	open: boolean;
	stay: () => void;
	leave: () => void;
}) {
	return (
		<DialogFrame
			open={open}
			close={stay}
			title="Descartar alterações?"
			description="Você tem configurações que ainda não foram salvas."
		>
			<p className="text-sm text-muted-foreground">
				Ao sair, os valores salvos serão mantidos e este rascunho será
				descartado.
			</p>
			<div className="mt-6 flex flex-wrap justify-end gap-3">
				<Button variant="ghost" className="min-h-12" onClick={stay}>
					Continuar editando
				</Button>
				<Button variant="brand" className="min-h-12" onClick={leave}>
					Descartar e sair
				</Button>
			</div>
		</DialogFrame>
	);
}
export { UnsavedChangesDialog };
