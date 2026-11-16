import { DemoError } from "@chama/demo";
import type { Participant } from "@chama/domain";
import { Button, Modal } from "@chama/ui";
import { CheckCircleIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { RequestField } from "../RequestField";
import { ReturnDetails } from "../ReturnDetails";
import { useRequestForm } from "./useRequestForm";

function RequestForm({
	pair,
	onExisting,
}: {
	pair: Participant;
	onExisting: (id: string) => void;
}) {
	const { form, mutation, success, duplicate, send } = useRequestForm(pair);
	return (
		<section className="request-panel" aria-label="Pedir retorno">
			{success && (
				<div className="success-banner" aria-live="polite">
					<CheckCircleIcon size={22} />
					<div>
						<strong>Pronto! Retorno solicitado para {success}.</strong>
						<p>Agora é aguardar. Você acompanha tudo por aqui.</p>
					</div>
				</div>
			)}
			<form onSubmit={form.handleSubmit((data) => send(data))} noValidate>
				<RequestField
					control={form.control}
					name="reference"
					label="Referência do pedido"
					placeholder="Ex.: 1045…"
					help="O código que você usa para identificar a entrega."
				/>
				<RequestField
					control={form.control}
					name="message"
					label="O que precisa combinar?"
					placeholder="Ex.: o cliente pediu para receber pela entrada lateral…"
					help="Até 500 caracteres."
					multiline
				/>
				<ReturnDetails form={form} />
				<p className="recipient-copy">
					Quem recebe: <strong>{pair.courier}</strong>
				</p>
				{mutation.isError && !duplicate && (
					<p className="error-banner" role="alert">
						{mutation.error.message} Seus dados foram mantidos.
					</p>
				)}
				<div className="form-actions">
					<Button type="submit" disabled={mutation.isPending}>
						<PaperPlaneTiltIcon size={18} />
						{mutation.isPending ? "Enviando…" : "Pedir retorno"}
					</Button>
				</div>
			</form>
			<Modal
				open={duplicate}
				onOpenChange={(open) => {
					if (!open) mutation.reset();
				}}
				title="Já existe uma solicitação pendente"
				description="Você pode consultar o contato ou enviar uma nova solicitação com este contexto."
			>
				<div className="dialog-actions">
					<Button variant="ghost" onClick={() => mutation.reset()}>
						Voltar
					</Button>
					<Button
						variant="outline"
						onClick={() => {
							const id =
								mutation.error instanceof DemoError
									? mutation.error.existingId
									: undefined;
							mutation.reset();
							if (id) onExisting(id);
						}}
					>
						Consultar contato
					</Button>
					<Button
						onClick={() => {
							mutation.reset();
							void form.handleSubmit((data) => send(data, true))();
						}}
					>
						Enviar novamente
					</Button>
				</div>
			</Modal>
		</section>
	);
}
export { RequestForm };
