import { Button } from "@chama/ui/button";
import { Input } from "@chama/ui/input";
import { Modal } from "@chama/ui/modal";

import { useId, useState } from "react";

export function ModalDemo() {
	const [open, setOpen] = useState(false);
	const id = useId();
	return (
		<div className="docs-component-demo">
			<Button type="button" onClick={() => setOpen(true)}>
				Abrir diálogo de exemplo
			</Button>
			<Modal
				open={open}
				onOpenChange={setOpen}
				title="Contexto do contato"
				description="Demonstração local. Nenhum dado é enviado."
			>
				<label htmlFor={id}>Observação de exemplo</label>
				<Input id={id} placeholder="Digite para experimentar" />
				<div className="dialog-actions">
					<Button
						variant="outline"
						type="button"
						onClick={() => setOpen(false)}
					>
						Concluir exemplo
					</Button>
				</div>
			</Modal>
		</div>
	);
}
