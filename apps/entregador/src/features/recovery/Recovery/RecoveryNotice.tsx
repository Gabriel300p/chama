import { ArrowClockwiseIcon } from "@phosphor-icons/react";
import type { RecoveryProps } from "./types";
export function RecoveryNotice({ phase, retry, pending }: RecoveryProps) {
	if (phase !== "reconnecting" && phase !== "expired") return null;
	return (
		<div
			className={
				"courier-recovery-notice flex items-center justify-between gap-3 mt-2 mx-5.5 mb-0 py-3 px-3.5 rounded-[14px] bg-(--surface-raised) text-[#c2cfc8] text-size-xs leading-[1.6] [&_button]:grid [&_button]:place-items-center [&_button]:min-w-9 [&_button]:min-h-9 [&_button]:bg-none [&_button]:border-0 [&_button]:text-[#84cbb7]"
			}
		>
			<output aria-live="polite">
				{phase === "expired"
					? "Esta demonstração terminou. Abra um convite atual para continuar."
					: "Reconectando. Suas conversas continuam aqui."}
			</output>
			{phase !== "expired" && (
				<button
					type="button"
					onClick={retry}
					disabled={pending}
					aria-label="Atualizar conversas"
				>
					<ArrowClockwiseIcon aria-hidden="true" />
				</button>
			)}
		</div>
	);
}
