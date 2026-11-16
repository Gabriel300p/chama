import { serviceNoticeStyle } from "./styles";

function ServiceNotice({
	status,
	isolated = false,
}: {
	status: "connecting" | "connected" | "reconnecting";
	isolated?: boolean;
}) {
	if (status === "connected" && !isolated) return null;
	return (
		<output aria-live="polite" className={serviceNoticeStyle}>
			{isolated
				? "Cenário local isolado. Alterações não são compartilhadas."
				: status === "connecting"
					? "Conectando às atualizações da demonstração…"
					: "Atualização interrompida. Os dados podem estar desatualizados. Tentando reconectar…"}
		</output>
	);
}
export { ServiceNotice };
