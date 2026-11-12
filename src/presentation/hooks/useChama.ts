import { useSyncExternalStore } from "react";
import { chamaService } from "#/domain/chama/service";

function useChama() {
	return useSyncExternalStore(chamaService.subscribe, chamaService.getSnapshot);
}

export { useChama };
