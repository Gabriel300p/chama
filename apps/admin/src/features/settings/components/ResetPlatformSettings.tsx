import { useResetPlatform } from "@chama/data";
import type { ResetMode } from "@chama/domain";
import { useToast } from "@chama/ui/composites";
import { Button } from "@chama/ui/primitives";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { ResetPlatformDialog } from "./ResetPlatformDialog";

function ResetPlatformSettings({
	dirty,
	busy,
	saved,
}: {
	dirty: boolean;
	busy: boolean;
	saved: () => void;
}) {
	const mutation = useResetPlatform();
	const { showToast } = useToast();
	const [open, setOpen] = useState(false);
	const [mode, setMode] = useState<ResetMode>("examples");
	return (
		<div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
			<div className="min-w-0">
				<h3 className="themed:font-brand-heading themed:font-display text-sm font-semibold">
					Reiniciar dados
				</h3>
				<p
					id="reset-platform-help"
					className="mt-1 text-sm text-muted-foreground"
				>
					Restaure o histórico de exemplo, sem solicitações pendentes.
				</p>
				{!mutation.supported && (
					<p className="mt-2 text-xs text-muted-foreground">
						Reinício disponível na sessão compartilhada.
					</p>
				)}
			</div>
			<Button
				variant="outline"
				className="min-h-12 self-start lg:shrink-0"
				disabled={!mutation.supported || busy || mutation.isPending}
				aria-describedby="reset-platform-help"
				onClick={() => {
					setMode("examples");
					mutation.reset();
					setOpen(true);
				}}
			>
				<ArrowCounterClockwiseIcon aria-hidden="true" />
				Reiniciar…
			</Button>
			<ResetPlatformDialog
				open={open}
				mode={mode}
				change={setMode}
				close={() => setOpen(false)}
				dirty={dirty}
				busy={mutation.isPending}
				error={
					mutation.isError
						? "Não foi possível confirmar o reinício. Confira o estado atual antes de tentar novamente."
						: undefined
				}
				confirm={() => {
					if (!mutation.isPending)
						mutation.mutate(mode, {
							onSuccess: () => {
								saved();
								setOpen(false);
								showToast({
									type: "success",
									title:
										mode === "empty"
											? "Dados da plataforma limpos."
											: "Exemplos restaurados.",
								});
							},
						});
				}}
			/>
		</div>
	);
}
export { ResetPlatformSettings };
