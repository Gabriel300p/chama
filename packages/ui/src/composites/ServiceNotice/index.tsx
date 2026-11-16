import { serviceNoticeStyle } from "./styles";

function ServiceNotice({
	status,
	isolated = false,
	onRestart,
}: {
	status: "connecting" | "connected" | "reconnecting" | "expired";
	onRestart?: () => void;
	isolated?: boolean;
}) {
	if (status === "connected" && !isolated) return null;
	return (
		<output aria-live="polite" className={serviceNoticeStyle}>
			{isolated
				? "Cenário local isolado. Alterações não são compartilhadas."
				: status === "expired"
					? "Sua demonstração expirou. O formulário foi preservado."
					: status === "connecting"
						? "Conectando às atualizações da demonstração…"
						: "Atualização interrompida. Os dados podem estar desatualizados. Tentando reconectar…"}
			{status === "expired" && onRestart && (
				<button
					type="button"
					className="ml-3 min-h-10 underline"
					onClick={onRestart}
				>
					Iniciar nova demonstração
				</button>
			)}
		</output>
	);
}
export { ServiceNotice };
