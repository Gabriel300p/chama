import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../domain/contracts";
import { makePrototypeService, unwrap } from "../services/PrototypeService";

function useScenario() {
	return useQuery({
		queryKey: [QUERY_KEYS.SCENARIO],
		queryFn: async () => unwrap(await makePrototypeService().scenario()),
		refetchInterval: 1000,
		refetchOnWindowFocus: true,
		retry: false,
	});
}
export { useScenario };
