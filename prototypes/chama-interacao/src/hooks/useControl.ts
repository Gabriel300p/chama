import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Fault } from "../domain/contracts";
import { QUERY_KEYS } from "../domain/contracts";
import { makePrototypeService, unwrap } from "../services/PrototypeService";

function useControl() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: async (input: {
			action: string;
			storeId?: string;
			fault?: Fault;
		}) => unwrap(await makePrototypeService().control(input)),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: [QUERY_KEYS.SCENARIO] });
			void client.invalidateQueries({ queryKey: [QUERY_KEYS.CONTACTS] });
		},
		retry: false,
	});
}
export { useControl };
