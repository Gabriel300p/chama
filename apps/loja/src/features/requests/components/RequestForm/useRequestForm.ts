import { useCreateContact } from "@chama/data";
import {
	ContactServiceError,
	type Participant,
	type RequestData,
	type RequestInput,
	requestSchema,
} from "@chama/domain";
import { useToast } from "@chama/ui/composites";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { draftAfterSend, initialDraft } from "../../model/session";
import { useRequesterSession } from "../../model/session-context";

function useRequestForm(pair: Participant, onExisting: (id: string) => void) {
	const session = useRequesterSession();
	const { showToast, removeToast } = useToast();
	const form = useForm<RequestInput, unknown, RequestData>({
		resolver: zodResolver(requestSchema),
		defaultValues: session.drafts[pair.id] ?? initialDraft(pair),
		mode: "onSubmit",
		reValidateMode: "onChange",
	});
	const mutation = useCreateContact();
	const attempt = useRef({ signature: "", id: "" });
	const duplicateId =
		mutation.error instanceof ContactServiceError
			? mutation.error.existingId
			: undefined;
	const saveDraft = () => {
		session.saveDraft(pair.id, form.getValues());
	};
	const send = (data: RequestData, allowDuplicate = false) => {
		if (mutation.isPending) return;
		const signature = JSON.stringify({ data, allowDuplicate });
		if (signature !== attempt.current.signature)
			attempt.current = { signature, id: crypto.randomUUID() };
		mutation.mutate(
			{
				storeId: pair.id,
				data,
				operationId: attempt.current.id,
				allowDuplicate,
			},
			{
				onSuccess: (contact) => {
					const next = draftAfterSend(data);
					session.saveDraft(pair.id, next);
					form.reset(next);
					const toastId = showToast({
						type: "success",
						title: "Retorno solicitado",
						message: `Pedido ${contact.reference}.`,
						action: {
							label: "Ver solicitação",
							onClick: () => {
								onExisting(contact.id);
								removeToast(toastId);
							},
						},
					});
					attempt.current = { signature: "", id: "" };
					// Wait for the submitted fieldset to become enabled in the committed render.
					requestAnimationFrame(() => form.setFocus("reference"));
				},
			},
		);
	};
	return { form, mutation, duplicateId, send, saveDraft };
}
export { useRequestForm };
