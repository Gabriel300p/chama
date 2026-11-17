import { Select } from "@chama/ui/select";
import { ServiceNotice } from "@chama/ui/service-notice";
import { useState } from "react";

function ServiceNoticeDemo() {
	const [status, setStatus] = useState<
		"connecting" | "connected" | "reconnecting"
	>("connecting");
	const [isolated, setIsolated] = useState(false);
	return (
		<div className="docs-component-demo">
			<label htmlFor="service-state">Estado da conexão de exemplo</label>
			<Select
				id="service-state"
				value={status}
				onChange={(e) => setStatus(e.target.value as typeof status)}
			>
				<option value="connecting">Conectando</option>
				<option value="connected">Conectado</option>
				<option value="reconnecting">Reconectando</option>
			</Select>
			<label className="docs-checkbox">
				<input
					type="checkbox"
					checked={isolated}
					onChange={(e) => setIsolated(e.target.checked)}
				/>
				Cenário local isolado de exemplo
			</label>
			<ServiceNotice status={status} isolated={isolated} />
			{status === "connected" && !isolated && (
				<p className="docs-note">Conexão normal: nenhum aviso exibido.</p>
			)}
		</div>
	);
}
export { ServiceNoticeDemo };
