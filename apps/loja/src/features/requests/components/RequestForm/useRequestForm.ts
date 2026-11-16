import { useCreateContact } from "@chama/data";
import {
	ContactServiceError,
	type Participant,
	type RequestData,
	type RequestInput,
	requestSchema,
} from "@chama/domain";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { draftAfterSend, initialDraft } from "../../model/session";
import { useRequesterSession } from "../../model/session-context";

function useRequestForm(pair: Participant) {
	const session = useRequesterSession();
	const form = useForm<RequestInput, unknown, RequestData>({
		resolver: zodResolver(requestSchema),
		defaultValues: session.drafts[pair.id] ?? initialDraft(pair),
		mode: "onBlur",
		reValidateMode: "onChange",
	});
	const mutation = useCreateContact();
	const [success, setSuccess] = useState<string | null>(null);
	const attempt = useRef({ signature: "", id: "" });
	const duplicateId =
		mutation.error instanceof ContactServiceError
			? mutation.error.existingId
			: undefined;
	const saveDraft = () => {
		session.saveDraft(pair.id, form.getValues());
		setSuccess(null);
	};
	const send = (data: RequestData, allowDuplicate = false) => {
		if (mutation.isPending) return;
		const signature = JSON.stringify({ data, allowDuplicate });
		if (signature !== attempt.current.signature)
			attempt.current = { signature, id: crypto.randomUUID() };
		setSuccess(null);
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
					setSuccess(contact.reference);
					attempt.current = { signature: "", id: "" };
					// Wait for the submitted fieldset to become enabled in the committed render.
					requestAnimationFrame(() => form.setFocus("reference"));
				},
			},
		);
	};
	return { form, mutation, success, duplicateId, send, saveDraft };
}
export { useRequestForm };
