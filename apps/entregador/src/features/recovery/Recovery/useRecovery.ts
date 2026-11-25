import type { ContactConnectionStatus } from "@chama/domain";
import { useEffect, useState } from "react";

export type RecoveryPhase =
	| "ready"
	| "loading"
	| "slow"
	| "reconnecting"
	| "unavailable"
	| "expired";
export type RecoveryInput = {
	hasData: boolean;
	isError: boolean;
	pending: boolean;
	fetching: boolean;
	paused: boolean;
	connection: ContactConnectionStatus;
	refreshing?: boolean;
};
export function recoveryPhase(
	input: RecoveryInput,
	delayed: boolean,
): RecoveryPhase {
	if (input.connection === "expired") return "expired";
	if (!input.hasData) {
		if (input.isError && !input.fetching && !input.paused) return "unavailable";
		return delayed ? "slow" : "loading";
	}
	const interrupted =
		input.isError ||
		input.paused ||
		input.refreshing ||
		input.connection !== "connected";
	return interrupted && delayed ? "reconnecting" : "ready";
}
export function useRecovery(input: RecoveryInput) {
	const interrupted =
		!input.hasData ||
		input.refreshing ||
		input.isError ||
		input.paused ||
		input.connection !== "connected";
	const [delayed, setDelayed] = useState(false);
	useEffect(() => {
		if (!interrupted) {
			setDelayed(false);
			return;
		}
		const timer = setTimeout(() => setDelayed(true), 5000);
		return () => clearTimeout(timer);
	}, [interrupted]);
	return recoveryPhase(input, interrupted && delayed);
}
