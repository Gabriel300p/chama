import { useContactRuntime } from "@chama/data";
import { DemoControls } from "@chama/demo";
import { HttpContactService } from "@chama/transport";
import { Button, Modal } from "@chama/ui";
import { useMutation } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";

function SharedDemoPage({ children }: { children?: ReactNode }) {
	const { service } = useContactRuntime();
	const [mode, setMode] = useState<"empty" | "examples" | null>(null);
	const mutation = useMutation({
		mutationFn: async (selected: "empty" | "examples") => {
			if (!(service instanceof HttpContactService))
				throw new Error("Use a sessão compartilhada para reiniciar.");
			await service.reset(selected);
		},
	});
	return (
		<DemoControls>
			{service instanceof HttpContactService && (
				<section aria-label="Sessão compartilhada">
					<h2>Reiniciar demonstração</h2>
					<p>
						{import.meta.env.VITE_PUBLIC_DEMO === "true"
							? "Afeta os três apps somente da sua demonstração. Outras pessoas mantêm seus dados."
							: "Afeta os três apps e todas as pessoas conectadas ao preview privado."}{" "}
						Os registros e configurações atuais serão substituídos.
					</p>
					<div className="dialog-actions">
						{(["empty", "examples"] as const).map((value) => (
							<Button
								key={value}
								variant="outline"
								onClick={() => {
									mutation.reset();
									setMode(value);
								}}
							>
								{value === "empty"
									? "Limpar demonstração"
									: "Restaurar exemplos"}
							</Button>
						))}
					</div>
					{mutation.isSuccess && (
						<output aria-live="polite">
							Demonstração reiniciada nos três apps.
						</output>
					)}
					<Modal
						open={mode !== null}
						onOpenChange={(open) => {
							if (!open && !mutation.isPending) setMode(null);
						}}
						title={
							mode === "empty" ? "Limpar demonstração?" : "Restaurar exemplos?"
						}
						description="Os registros atuais serão substituídos para todos os apps conectados. Esta ação não pode ser desfeita."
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
								onClick={() => setMode(null)}
							>
								Cancelar
							</Button>
							<Button
								disabled={mutation.isPending}
								onClick={() => {
									if (mode)
										mutation.mutate(mode, { onSuccess: () => setMode(null) });
								}}
							>
								{mutation.isPending ? "Reiniciando…" : "Confirmar reinício"}
							</Button>
						</div>
					</Modal>
				</section>
			)}
			{children}
		</DemoControls>
	);
}
export { SharedDemoPage };
