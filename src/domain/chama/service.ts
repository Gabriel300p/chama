import type { RequestInput, SettingsInput } from "./schema";
import { requestSchema, settingsSchema } from "./schema";
import type { ContactRequest, SessionSnapshot } from "./types";

const InitialSettings = Object.freeze({
	storeName: "Loja da Esquina",
	driverName: "Rafael Oliveira",
	driverPhone: "11900000000",
	acceptingRequests: true,
});

class ChamaService {
	private snapshot: SessionSnapshot = Object.freeze({
		requests: Object.freeze([]),
		settings: InitialSettings,
	});
	private listeners = new Set<() => void>();
	private generation = 0;
	private sequence = 0;

	constructor(private readonly delay = 350) {}

	getSnapshot = () => this.snapshot;

	subscribe = (listener: () => void) => {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	};

	private publish(snapshot: SessionSnapshot) {
		this.snapshot = Object.freeze(snapshot);
		for (const listener of this.listeners) listener();
	}

	private async wait() {
		const generation = this.generation;
		await new Promise<void>((resolve) => setTimeout(resolve, this.delay));
		if (generation !== this.generation)
			throw new Error("A sessão foi reiniciada. Tente novamente.");
	}

	async create(input: RequestInput): Promise<ContactRequest> {
		const data = requestSchema.parse(input);
		await this.wait();
		const settings = this.snapshot.settings;
		if (!settings.acceptingRequests)
			throw new Error(
				"Os novos contatos estão pausados. Tente novamente quando a operação retomar.",
			);
		const now = new Date().toISOString();
		this.sequence += 1;
		const request: ContactRequest = Object.freeze({
			...data,
			contactName: data.contactName || settings.storeName,
			id: crypto.randomUUID(),
			code: `CH-${String(this.sequence).padStart(4, "0")}`,
			storeName: settings.storeName,
			driverName: settings.driverName,
			driverPhone: settings.driverPhone,
			createdAt: now,
			notifiedAt: now,
			status: "pendente",
			attendedAt: null,
		});
		this.publish({
			...this.snapshot,
			requests: Object.freeze([request, ...this.snapshot.requests]),
		});
		return request;
	}

	async confirmAttendance(id: string) {
		await this.wait();
		const request = this.snapshot.requests.find((item) => item.id === id);
		if (!request)
			throw new Error("Não encontramos essa solicitação. Atualize a lista.");
		if (request.status === "atendida") return;
		const requests = this.snapshot.requests.map((item) => {
			if (item.id !== id) return item;
			return Object.freeze({
				...item,
				status: "atendida" as const,
				attendedAt: new Date().toISOString(),
			});
		});
		this.publish({ ...this.snapshot, requests: Object.freeze(requests) });
	}

	async updateSettings(input: SettingsInput) {
		const settings = Object.freeze(settingsSchema.parse(input));
		await this.wait();
		this.publish({ ...this.snapshot, settings });
	}

	reset() {
		this.generation += 1;
		this.sequence = 0;
		this.publish({ requests: Object.freeze([]), settings: InitialSettings });
	}
}

const chamaService = new ChamaService();

export { ChamaService, chamaService, InitialSettings };
