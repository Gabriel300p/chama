import { Button } from "@chama/ui/primitives";
import { CheckCircleIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { RequestStyles } from "../../styles";
import { DuplicateRequestDialog } from "../DuplicateRequestDialog";
import { RequestField } from "../RequestField";
import { ReturnDetails } from "../ReturnDetails";
import type { RequestFormProps } from "./types";
import { useRequestForm } from "./useRequestForm";

function RequestForm({ pair, onExisting }: RequestFormProps) {
	const { form, mutation, success, duplicateId, send, saveDraft } =
		useRequestForm(pair);
	return (
		<section className={RequestStyles.panel} aria-label="Pedir retorno">
			{success && (
				<div className={RequestStyles.success} aria-live="polite">
					<CheckCircleIcon size={22} aria-hidden="true" />
					<div>
						<strong>Pronto! Retorno solicitado para {success}.</strong>
						<p>Você acompanha o pedido ao lado.</p>
					</div>
				</div>
			)}
			<form onSubmit={form.handleSubmit((data) => send(data))} noValidate>
				<fieldset disabled={mutation.isPending} className={RequestStyles.form}>
					<RequestField
						control={form.control}
						name="reference"
						label="Referência do pedido"
						placeholder="Ex.: 1045…"
						help="O código que você usa para identificar a entrega."
						onEdit={saveDraft}
					/>
					<RequestField
						control={form.control}
						name="message"
						label="O que precisa combinar?"
						placeholder="Ex.: o cliente pediu para receber pela entrada lateral…"
						help="Até 500 caracteres."
						multiline
						onEdit={saveDraft}
					/>
					<ReturnDetails form={form} onEdit={saveDraft} />
					<p className={RequestStyles.recipient}>
						Quem recebe:{" "}
						<strong className="text-foreground">{pair.courier}</strong>
					</p>
					{mutation.isError && !duplicateId && (
						<p className={RequestStyles.error} role="alert">
							{mutation.error.message} Seus dados foram mantidos.
						</p>
					)}
					<Button
						className={RequestStyles.submit}
						variant="brand"
						type="submit"
						disabled={mutation.isPending}
					>
						<PaperPlaneTiltIcon size={18} aria-hidden="true" />
						{mutation.isPending ? "Enviando…" : "Pedir retorno"}
					</Button>
				</fieldset>
			</form>
			<DuplicateRequestDialog
				existingId={duplicateId}
				close={() => mutation.reset()}
				consult={(id) => {
					mutation.reset();
					onExisting(id);
				}}
				resend={() => {
					mutation.reset();
					void form.handleSubmit((data) => send(data, true))();
				}}
			/>
		</section>
	);
}
export { RequestForm };
