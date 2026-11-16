import { Button } from "@chama/ui/primitives";

function FormActions({
	dirty,
	busy = false,
	discard,
}: {
	dirty: boolean;
	busy?: boolean;
	discard: () => void;
}) {
	return (
		<div className="mt-6 flex flex-wrap justify-end gap-3">
			<Button
				type="button"
				variant="ghost"
				className="min-h-12"
				disabled={!dirty || busy}
				onClick={discard}
			>
				Descartar
			</Button>
			<Button
				type="submit"
				variant="brand"
				className="min-h-12"
				disabled={!dirty || busy}
			>
				{busy ? "Salvando…" : "Salvar alterações"}
			</Button>
		</div>
	);
}
export { FormActions };
