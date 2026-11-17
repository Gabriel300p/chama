import { Button } from "@chama/ui/button";
import { Select } from "@chama/ui/select";
import { useToast } from "@chama/ui/toast";
import type { ToastType } from "@chama/ui/toast-types";
import { useState } from "react";

function ToastControls() {
	const { showToast, clearToasts, removeToast } = useToast();
	const [type, setType] = useState<ToastType>("success");
	const [persistent, setPersistent] = useState(false);
	const [acted, setActed] = useState(false);
	return (
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
			<label htmlFor="toast-type">Tipo do aviso de exemplo</label>
			<Select
				id="toast-type"
				value={type}
				onChange={(e) => setType(e.target.value as ToastType)}
			>
				{["success", "error", "warning", "info"].map((value) => (
					<option key={value} value={value}>
						{value}
					</option>
				))}
			</Select>
			<label
				className={
					"docs-checkbox [&_input]:w-5 [&_input]:h-5 [&_input]:accent-(--central-editorial)"
				}
			>
				<input
					type="checkbox"
					checked={persistent}
					onChange={(e) => setPersistent(e.target.checked)}
				/>
				Manter aviso até fechar
			</label>
			<div className="flex flex-wrap items-center gap-3">
				<Button
					type="button"
					onClick={() => {
						setActed(false);
						const id = showToast({
							type,
							title: "Aviso da Central",
							message: "Exemplo interativo, sem alterar dados dos apps.",
							persistent,
							action: {
								label: "Experimentar ação",
								onClick: () => {
									setActed(true);
									removeToast(id);
								},
							},
						});
					}}
				>
					Mostrar aviso de exemplo
				</Button>
				<Button type="button" variant="secondary" onClick={clearToasts}>
					Fechar todos os avisos
				</Button>
			</div>
			<output aria-live="polite">
				{acted
					? "Ação do aviso executada."
					: "A ação do aviso pode ser experimentada."}
			</output>
		</div>
	);
}
export { ToastControls };
