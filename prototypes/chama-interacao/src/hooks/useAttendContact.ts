import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AttendanceInput } from "../domain/contracts";
import { QUERY_KEYS } from "../domain/contracts";
import {
	makePrototypeService,
	PrototypeError,
	unwrap,
} from "../services/PrototypeService";

function useAttendContact() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: async ({ id, ...input }: AttendanceInput & { id: string }) =>
			unwrap(await makePrototypeService().attend(id, input)),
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
export { useAttendContact };
