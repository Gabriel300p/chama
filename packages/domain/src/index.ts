import type { RequestData } from "./schema";

interface Participant {
	id: string;
	store: string;
	courier: string;
	courierId: string;
	phone: string;
	internalPhone: string;
	initials: string;
}
interface ContactEvent {
	kind: "created" | "notified" | "confirmed";
	at: string;
	actor: string;
}
interface Contact extends RequestData {
	id: string;
	storeId: string;
	courierId: string;
	store: string;
	courier: string;
	status: "pending" | "attended";
	createdAt: string;
	attendedAt: string | null;
	events: ContactEvent[];
}
type ContactConnectionStatus =
	| "connecting"
	| "connected"
	| "reconnecting"
	| "expired";
type ContactServiceEvent =
	| { type: "changed"; operationChanged?: true }
	| { type: "connection"; status: ContactConnectionStatus };
interface ContactService {
	renewSession?(): Promise<void>;
	subscribe?(listener: (event: ContactServiceEvent) => void): () => void;
	list(options?: { signal?: AbortSignal }): Promise<Contact[]>;
	create(
		storeId: string,
		data: RequestData,
		operationId: string,
		allowDuplicate?: boolean,
	): Promise<Contact>;
	confirm(id: string, courierId: string): Promise<Contact>;
}
const Participants: Participant[] = [
	{
		id: "esquina",
		store: "Z Deli",
		courier: "Gabriel",
		courierId: "rafael",
		phone: "11900000001",
		internalPhone: "11900000011",
		initials: "ZD",
	},
	{
		id: "central",
		store: "Holy Burger",
		courier: "Gabriel",
		courierId: "rafael",
		phone: "11900000002",
		internalPhone: "11900000011",
		initials: "HB",
	},
	{
		id: "jardim",
		store: "Osnir Hamburger",
		courier: "Gabriel",
		courierId: "rafael",
		phone: "11900000003",
		internalPhone: "11900000011",
		initials: "OH",
	},
	{
		id: "buzina",
		store: "Buzina Burgers",
		courier: "Lucas",
		courierId: "lucas",
		phone: "11900000004",
		internalPhone: "11900000012",
		initials: "BB",
	},
	{
		id: "patties",
		store: "Patties",
		courier: "Lucas",
		courierId: "lucas",
		phone: "11900000005",
		internalPhone: "11900000012",
		initials: "PT",
	},
];
function minutesWaiting(contact: Contact) {
	return Math.max(
		0,
		Math.floor((Date.now() - Date.parse(contact.createdAt)) / 60000),
	);
}
function formatPhone(phone: string) {
	return phone.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}
function timeLabel(date: string) {
	return new Date(date).toLocaleTimeString("pt-BR", {
		timeZone: "America/Sao_Paulo",
		hour: "2-digit",
		minute: "2-digit",
	});
}
export { Participants, minutesWaiting, formatPhone, timeLabel };
export type { Participant, Contact, ContactEvent, ContactService };
export type { Period } from "./analytics";
export {
	contactMetrics,
	contactsInPeriod,
	dayKey,
	inPeriod,
	periodWindow,
	TIME_ZONE,
	volumeSeries,
} from "./analytics";
export type { RequestData, RequestInput } from "./schema";
export { requestSchema } from "./schema";

export { ContactServiceError } from "./service-error";

export type { ContactConnectionStatus, ContactServiceEvent };

export * from "./admin-settings";

export * from "./push";
