import type { SettingsData } from "./schema";

interface ContactRequest {
	readonly id: string;
	readonly code: string;
	readonly reference: string;
	readonly contactName: string;
	readonly phone: string;
	readonly message: string;
	readonly storeName: string;
	readonly driverName: string;
	readonly driverPhone: string;
	readonly createdAt: string;
	readonly notifiedAt: string;
	readonly attendedAt: string | null;
	readonly status: "pendente" | "atendida";
}

interface SessionSnapshot {
	readonly requests: readonly ContactRequest[];
	readonly settings: Readonly<SettingsData>;
}

type Profile = "solicitante" | "entregador" | "admin";

export type { ContactRequest, Profile, SessionSnapshot };
