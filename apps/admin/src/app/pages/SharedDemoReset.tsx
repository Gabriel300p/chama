import { useContactRuntime } from "@chama/data";
import { HttpContactService } from "@chama/transport";
import { Button } from "@chama/ui/primitives";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { DialogFrame } from "../../shared/components/DialogFrame";

function SharedDemoReset() {
	const { service } = useContactRuntime();
	const [mode, setMode] = useState<"empty" | "examples" | null>(null);
	const mutation = useMutation({
		mutationFn: async (selected: "empty" | "examples") => {
			if (!(service instanceof HttpContactService))
				throw new Error("Use a sessão compartilhada para reiniciar.");
			await service.reset(selected);
		},
	});
	if (!(service instanceof HttpContactService)) return null;
	return (
		<section
			className="rounded-2xl bg-card p-6"
			aria-label="Sessão compartilhada"
		>
			<h2 className="font-display text-lg font-[550]">
				Reiniciar demonstração
			</h2>
			<p className="mt-2 text-sm text-muted-foreground">
				{import.meta.env.VITE_PUBLIC_DEMO === "true"
					? "Afeta todas as pessoas e dispositivos desta demonstração pública."
					: "Afeta os três apps conectados ao preview privado."}{" "}
				Os registros atuais serão substituídos.
			</p>
			<div className="mt-4 flex flex-wrap gap-3">
				{(["empty", "examples"] as const).map((value) => (
					<Button
						key={value}
						variant="outline"
						onClick={() => {
							mutation.reset();
							setMode(value);
						}}
					>
						{value === "empty" ? "Limpar demonstração" : "Restaurar exemplos"}
					</Button>
				))}
			</div>
			{mutation.isSuccess && (
				<output className="mt-4 block text-sm">
					Demonstração reiniciada nos três apps.
				</output>
			)}
			<DialogFrame
				open={mode !== null}
				close={() => setMode(null)}
				busy={mutation.isPending}
				title={
					mode === "empty" ? "Limpar demonstração?" : "Restaurar exemplos?"
				}
				description="Os contatos e as configurações serão reiniciados para todas as pessoas e dispositivos conectados. Esta ação não pode ser desfeita."
			>
				{mutation.isError && (
					<p role="alert" className="text-sm text-destructive">
						{mutation.error.message}
					</p>
				)}
				<div className="mt-6 flex flex-wrap justify-end gap-3">
					<Button
						variant="ghost"
						disabled={mutation.isPending}
						onClick={() => setMode(null)}
					>
						Cancelar
					</Button>
					<Button
						variant="brand"
						disabled={mutation.isPending}
						onClick={() => {
							if (mode)
								mutation.mutate(mode, { onSuccess: () => setMode(null) });
						}}
					>
						{mutation.isPending ? "Reiniciando…" : "Confirmar reinício"}
					</Button>
				</div>
			</DialogFrame>
		</section>
	);
}
export { SharedDemoReset };
