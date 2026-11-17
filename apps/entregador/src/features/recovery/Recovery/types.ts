import type { RecoveryPhase } from "./useRecovery";
export type RecoveryProps = {
	phase: RecoveryPhase;
	headingId?: string;
	retry: () => void;
	pending?: boolean;
};
