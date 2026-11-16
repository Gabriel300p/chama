import { serviceNoticeStyle } from "./styles";

function ServiceNotice({
	status,
}: {
	status: "connecting" | "connected" | "reconnecting";
}) {
	if (status === "connected") return null;
	return (
		<output aria-live="polite" className={serviceNoticeStyle}>
			{status === "connecting"
				? "Conectando às atualizações da demonstração…"
				: "Atualização interrompida. Os dados podem estar desatualizados. Tentando reconectar…"}
		</output>
	);
}
export { ServiceNotice };
