import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateInput } from "../domain/contracts";
import { QUERY_KEYS } from "../domain/contracts";
import {
	makePrototypeService,
	PrototypeError,
	unwrap,
} from "../services/PrototypeService";

function useCreateContact() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: async (command: CreateInput) =>
			unwrap(await makePrototypeService().create(command)),
		retry: false,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: [QUERY_KEYS.CONTACTS] });
		},
		onError: (error) => {
			if (error instanceof PrototypeError && error.code === "SESSION")
				void client.invalidateQueries({ queryKey: [QUERY_KEYS.SCENARIO] });
		},
	});
}
export { useCreateContact };
