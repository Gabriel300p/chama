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
		<div className="docs-component-demo">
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
			<label className="docs-checkbox">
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
