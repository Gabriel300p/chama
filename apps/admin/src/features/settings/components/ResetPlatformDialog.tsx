import type { ResetMode } from "@chama/domain";
import { Button } from "@chama/ui/primitives";
import { useRef } from "react";
import { DialogFrame } from "../../../shared/components/DialogFrame";

const choices = [
	{
		value: "empty",
		label: "Começar vazio",
		description: "Apagar os contatos e o histórico atuais.",
	},
	{
		value: "examples",
		label: "Restaurar exemplos",
		description:
			"Repor 60 atendimentos concluídos dos últimos 14 dias, sem pendências.",
	},
] as const;
function ResetPlatformDialog({
	open,
	mode,
	change,
	close,
	confirm,
	busy,
	dirty,
	error,
}: {
	open: boolean;
	mode: ResetMode;
	change: (mode: ResetMode) => void;
	close: () => void;
	confirm: () => void;
	busy: boolean;
	dirty: boolean;
	error?: string;
}) {
	const cancelRef = useRef<HTMLButtonElement>(null);
	return (
		<DialogFrame
			open={open}
			close={close}
			busy={busy}
			initialFocusRef={cancelRef}
			title="Reiniciar dados da plataforma?"
			description="Afeta todas as pessoas e dispositivos conectados a esta operação, nos apps Loja, Entregador e Admin."
		>
			<fieldset disabled={busy} className="space-y-3">
				<legend className="sr-only">Modo de reinício</legend>
				{choices.map((choice) => (
					<label
						key={choice.value}
						className="flex cursor-pointer items-start gap-3 rounded-2xl bg-secondary/50 p-4 transition-shadow duration-200 has-checked:shadow-admin-nav"
					>
						<input
							type="radio"
							aria-label={choice.label}
							name="reset-mode"
							value={choice.value}
							checked={mode === choice.value}
							onChange={() => change(choice.value)}
							className="mt-1 size-4 shrink-0 accent-primary"
						/>
						<span>
							<span className="block text-sm font-semibold">
								{choice.label}
							</span>
							<span className="mt-1 block text-xs text-muted-foreground">
								{choice.description}
							</span>
						</span>
					</label>
				))}
			</fieldset>
			<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
				As lojas ficarão disponíveis e o tempo de atenção voltará para 15
				minutos. Os dados atuais serão substituídos. Essa ação não pode ser
				desfeita.
			</p>
			{dirty && (
				<p className="mt-3 text-sm text-warning">
					A alteração não salva no tempo de atenção também será descartada.
				</p>
			)}
			{error && (
				<p role="alert" className="mt-4 text-sm text-destructive">
					{error}
				</p>
			)}
			<div className="mt-6 flex flex-wrap justify-end gap-3">
				<Button
					ref={cancelRef}
					variant="ghost"
					className="min-h-12"
					disabled={busy}
					onClick={close}
				>
					Cancelar
				</Button>
				<Button
					variant="brand"
					className="min-h-12"
					disabled={busy}
					onClick={confirm}
				>
					{busy
						? "Reiniciando…"
						: mode === "empty"
							? "Limpar dados"
							: "Restaurar exemplos"}
				</Button>
			</div>
		</DialogFrame>
	);
}
export { ResetPlatformDialog };
