import { DemoError, useCreateContact } from "@chama/demo";
import {
	formatPhone,
	type Participant,
	type RequestData,
	type RequestInput,
	requestSchema,
} from "@chama/domain";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

function useRequestForm(pair: Participant) {
	const defaults = {
		reference: "",
		message: "",
		contactName: "",
		phone: formatPhone(pair.phone),
	};
	const form = useForm<RequestInput, unknown, RequestData>({
		resolver: zodResolver(requestSchema),
		defaultValues: defaults,
		mode: "onBlur",
		reValidateMode: "onChange",
	});
	const mutation = useCreateContact();
	const [success, setSuccess] = useState<string | null>(null);
	const attempt = useRef({ signature: "", id: "" });
	const duplicate =
		mutation.error instanceof DemoError && Boolean(mutation.error.existingId);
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
					setSuccess(contact.reference);
					form.reset(defaults);
					attempt.current = { signature: "", id: "" };
				},
			},
		);
	};
	return { form, mutation, success, duplicate, send };
}
export { useRequestForm };
