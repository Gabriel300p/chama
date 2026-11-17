import { ArrowClockwiseIcon } from "@phosphor-icons/react";
import type { RecoveryProps } from "./types";
export function RecoveryNotice({ phase, retry, pending }: RecoveryProps) {
	if (phase !== "reconnecting" && phase !== "expired") return null;
	return (
		<div className="courier-recovery-notice">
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
