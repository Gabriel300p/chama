import { DuplicateRequestDialog } from "../DuplicateRequestDialog";
import { PanelTransition } from "../PanelTransition";
import { RequestAction } from "../RequestAction";
import { RequestField } from "../RequestField/RequestField";
import { RequestReview } from "../RequestReview";
import { RequestTracking } from "../RequestTracking/RequestTracking";
import { ReturnDetails } from "../ReturnDetails/ReturnDetails";
import type { RequestFormProps } from "./types";
import { useRequestForm } from "./useRequestForm";

function RequestForm({
	pair,
	selected,
	select,
	compose,
	onSending,
	focus,
}: RequestFormProps) {
	const {
		form,
		mutation,
		duplicateId,
		send,
		saveDraft,
		review,
		prepare,
		edit,
	} = useRequestForm(pair, (contact) => select(contact.id), onSending);
	const identity = selected
		? `contact:${selected.id}`
		: review
			? "review"
			: "edit";
	return (
		<>
			<PanelTransition
				identity={identity}
				focus={focus || form.formState.isSubmitted}
			>
				{selected ? (
					<RequestTracking
						contact={selected}
						create={() => {
							edit();
							compose();
						}}
					/>
				) : review ? (
					<RequestReview
						data={review}
						pair={pair}
						pending={mutation.isPending}
						error={
							mutation.isError && !duplicateId
								? mutation.error.message
								: undefined
						}
						edit={edit}
						confirm={() => void send()}
					/>
				) : (
					<form
						onSubmit={form.handleSubmit(prepare)}
						noValidate
						aria-label="Pedir retorno"
					>
						<fieldset className="grid gap-5">
							<legend className="sr-only">Dados da solicitação</legend>
							<p className="text-xs text-muted-foreground">
								<span className="mr-1 text-primary-hover" aria-hidden="true">
									*
								</span>{" "}
								Campos obrigatórios
							</p>
							<RequestField
								control={form.control}
								name="reference"
								label="Referência do pedido"
								placeholder="Ex.: 1045"
								help="O código que sua loja usa para identificar a entrega."
								onEdit={saveDraft}
							/>
							<RequestField
								control={form.control}
								name="message"
								label="O que precisa combinar?"
								placeholder="Conte o que o entregador precisa saber para retornar…"
								help="Conte o que precisa resolver, em pelo menos 5 caracteres."
								multiline
								onEdit={saveDraft}
							/>
							<ReturnDetails
								form={form}
								onEdit={saveDraft}
								courier={pair.courier}
							/>
							<div className="grid gap-4">
								<RequestAction type="submit" />
								<p className="text-center text-xs text-muted-foreground">
									Você confere tudo antes de enviar.
								</p>
							</div>
						</fieldset>
					</form>
				)}
			</PanelTransition>
			<DuplicateRequestDialog
				existingId={duplicateId}
				close={() => mutation.reset()}
				consult={(id) => {
					mutation.reset();
					select(id);
				}}
				resend={() => {
					mutation.reset();
					void send(true);
				}}
			/>
		</>
	);
}

export { RequestForm };
