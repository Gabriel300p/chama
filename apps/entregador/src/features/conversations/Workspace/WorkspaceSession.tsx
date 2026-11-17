import { useContactRuntime } from "@chama/data";
import type { Contact, Participant } from "@chama/domain";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { useCourierNotifications } from "../../notifications/Notifications/useCourierNotifications";
import { PushNotifications } from "../../push/PushNotifications/PushNotifications";
import { Workspace } from "./Workspace";

/** Keep read/selection continuity while recreating gestures and drawers after suspension. */
export function WorkspaceSession({
	contacts,
	pair,
	threshold,
	initialContactId,
	resuming,
	recovery,
	recoveryNotice,
	unavailable,
}: {
	contacts: Contact[];
	pair: Participant;
	threshold: number;
	initialContactId?: string;
	resuming: boolean;
	recovery?: ReactNode;
	recoveryNotice?: ReactNode;
	unavailable: boolean;
}) {
	const { service } = useContactRuntime();
	const selected = useRef<string | null | undefined>(initialContactId);
	const [tick, setTick] = useState(0);
	const notifications = useCourierNotifications(
		contacts,
		threshold,
		tick,
		resuming,
	);
	const rememberSelection = useCallback((id: string | null | undefined) => {
		selected.current = id;
	}, []);
	useEffect(() => {
		const timer = setInterval(() => setTick((value) => value + 1), 15000);
		return () => clearInterval(timer);
	}, []);
	return (
		<>
			{service.subscribe && (
				<PushNotifications pair={pair} suspended={resuming} />
			)}
			{!resuming && (
				<Workspace
					contacts={contacts}
					pair={pair}
					threshold={threshold}
					initialContactId={selected.current}
					onSelectionChange={rememberSelection}
					notifications={notifications}
					recovery={recovery}
					recoveryNotice={recoveryNotice}
					unavailable={unavailable}
				/>
			)}
		</>
	);
}
