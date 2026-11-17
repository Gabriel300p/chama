import type { ReactNode } from "react";

interface DetailContact {
	id: string;
	reference: string;
	message: string;
	store: string;
	courier: string;
	phone: string;
	contactName: string;
	status: "pending" | "attended";
	createdAt?: string;
	attendedAt?: string | null;
	events: {
		kind: "created" | "notified" | "confirmed";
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
	restoreFocus?: (opener: HTMLElement | null) => void;
}
export type { DetailContact, ContactDetailProps };
