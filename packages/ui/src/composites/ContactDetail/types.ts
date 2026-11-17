import type { ReactNode } from "react";

interface DetailContact {
	id: string;
	reference: string;
	message: string;
	store: string;
	courier: string;
	phone: string;
	contactName: string;
	status: "pending" | "attended" | "dismissed" | "awaiting_store" | "closed";
	createdAt?: string;
	attendedAt?: string | null;
	closedAt?: string | null;
	statusLabel?: string;
	courierConfirmedAt?: string | null;
	storeReviewDeadlineAt?: string | null;
	events: {
		id?: string;
		kind:
			| "created"
			| "notified"
			| "confirmed"
			| "return_recorded"
			| "reopened"
			| "courier_confirmed"
			| "store_finalized"
			| "store_dismissed"
			| "auto_closed";
		comment?: string;
		at: string;
		actor: string;
	}[];
}
interface ContactDetailProps {
	contact?: DetailContact;
	close: () => void;
	internalPhone?: string;
	waitingMinutes?: number;
	storeLink?: ReactNode;
	courierLink?: ReactNode;
	actions?: ReactNode;
	status?: ReactNode;
	eventLabels?: Record<string, string>;
	closeBlocked?: boolean;
	restoreFocus?: (opener: HTMLElement | null) => void;
}
export type { DetailContact, ContactDetailProps };
