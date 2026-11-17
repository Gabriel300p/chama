import { Select } from "@chama/ui/select";
import { ServiceNotice } from "@chama/ui/service-notice";
import { useState } from "react";

function ServiceNoticeDemo() {
	const [status, setStatus] = useState<
		"connecting" | "connected" | "reconnecting"
	>("connecting");
	const [isolated, setIsolated] = useState(false);
	return (
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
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
			<label
				className={
					"docs-checkbox [&_input]:w-5 [&_input]:h-5 [&_input]:accent-(--central-editorial)"
				}
			>
				<input
					type="checkbox"
					checked={isolated}
					onChange={(e) => setIsolated(e.target.checked)}
				/>
				Cenário local isolado de exemplo
			</label>
			<ServiceNotice status={status} isolated={isolated} />
			{status === "connected" && !isolated && (
				<p className={"docs-note text-size-sm text-(--muted-foreground)"}>
					Conexão normal: nenhum aviso exibido.
				</p>
			)}
		</div>
	);
}
export { ServiceNoticeDemo };
