import { useCreateContact } from "@chama/data";
import {
	type Contact,
	ContactServiceError,
	type Participant,
	type RequestData,
	type RequestInput,
	requestSchema,
} from "@chama/domain";
import { useToast } from "@chama/ui/composites";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { draftAfterSend, initialDraft } from "../../model/session";
import { useRequesterSession } from "../../model/session-context";

function useRequestForm(
	pair: Participant,
	onCreated: (contact: Contact) => void,
	onSending: (sending: boolean) => void,
) {
	const session = useRequesterSession();
	const { showToast } = useToast();
	const form = useForm<RequestInput, unknown, RequestData>({
		resolver: zodResolver(requestSchema),
		defaultValues: session.drafts[pair.id] ?? initialDraft(pair),
		mode: "onSubmit",
		reValidateMode: "onChange",
	});
	const mutation = useCreateContact();
	const attempt = useRef({ signature: "", id: "" });
	const inFlight = useRef(false);
	const duplicateAllowed = useRef(false);
	const [review, setReview] = useState<RequestData | null>(null);
	const duplicateId =
		mutation.error instanceof ContactServiceError
			? mutation.error.existingId
			: undefined;
	const saveDraft = () => {
		session.saveDraft(pair.id, form.getValues());
	};
	const prepare = (data: RequestData) => {
		duplicateAllowed.current = false;
		mutation.reset();
		saveDraft();
		setReview(data);
	};
	const edit = () => {
		mutation.reset();
		setReview(null);
	};
	const send = async (allowDuplicate = duplicateAllowed.current) => {
		if (!review || inFlight.current) return;
		const data = review;
		inFlight.current = true;
		duplicateAllowed.current = allowDuplicate;
		onSending(true);
		const signature = JSON.stringify({ data, allowDuplicate });
		if (signature !== attempt.current.signature)
			attempt.current = { signature, id: crypto.randomUUID() };
		try {
			const contact = await mutation.mutateAsync({
				storeId: pair.id,
				data,
				operationId: attempt.current.id,
				allowDuplicate,
			});
			const next = draftAfterSend(data);
			session.saveDraft(pair.id, next);
			form.reset(next);
			showToast({
				type: "success",
				variant: "brand",
				title: "Chama enviado!",
				message: `${contact.courier} recebeu o pedido ${contact.reference}. Agora é aguardar o retorno.`,
			});
			attempt.current = { signature: "", id: "" };
			setReview(null);
			onCreated(contact);
		} catch {
			// React Query retains the error for the review and duplicate states.
		} finally {
			inFlight.current = false;
			onSending(false);
		}
	};
	return {
		form,
		mutation,
		duplicateId,
		send,
		saveDraft,
		review,
		prepare,
		edit,
	};
}
export { useRequestForm };
