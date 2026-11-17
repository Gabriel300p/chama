import {
	type ContactService,
	ContactServiceError as DemoError,
	Participants,
	type RecordReturnInput,
	type ReopenContactInput,
	type RequestData,
} from "@chama/domain";
import { ContactStore, seedContacts } from "@chama/mock";

type DemoScenario =
	| "normal"
	| "empty"
	| "error"
	| "loading"
	| "incoming"
	| "long";
class LocalContactService implements ContactService {
	private store: ContactStore;
	private fault = false;
	private incomingAdded = false;
	private reads = 0;
	constructor(readonly scenario: DemoScenario = "normal") {
		const contacts = scenario === "empty" ? [] : seedContacts();
		this.store = new ContactStore(contacts);
		if (scenario === "long") {
			const pair = Participants[0];
			this.store.create(
				pair.id,
				{
					reference: "LONGO",
					contactName: "Marina",
					phone: pair.phone,
					message:
						"O cliente pediu para receber pela entrada lateral, ao lado da portaria. Precisamos combinar o acesso antes da chegada. "
							.repeat(5)
							.slice(0, 500),
				},
				"review-long",
			);
		}
	}
	private async wait() {
		await new Promise((resolve) =>
			setTimeout(resolve, this.scenario === "loading" ? 1800 : 350),
		);
		if (this.scenario === "error" || this.fault) {
			this.fault = false;
			throw new DemoError("Não foi possível concluir. Tente novamente.");
		}
	}
	failNext() {
		this.fault = true;
	}

	async list() {
		await this.wait();
		this.reads += 1;
		if (this.scenario === "incoming" && this.reads > 1 && !this.incomingAdded) {
			this.incomingAdded = true;
			await this.addIncoming();
		}
		return this.store.list();
	}
	async create(
		storeId: string,
		data: RequestData,
		operationId: string,
		allowDuplicate = false,
	) {
		await this.wait();
		return this.store.create(storeId, data, operationId, allowDuplicate);
	}
	async recordReturn(id: string, input: RecordReturnInput) {
		await this.wait();
		return this.store.recordReturn(id, input);
	}
	async reopen(id: string, input: ReopenContactInput) {
		await this.wait();
		return this.store.reopen(id, input);
	}

	async addIncoming(storeId = "esquina") {
		const pair = Participants.find((p) => p.id === storeId);
		if (!pair) throw new DemoError("Loja não encontrada.");
		return this.create(
			storeId,
			{
				reference: `N${this.store.list().length + 1}`,
				contactName: "Marina",
				phone: pair.phone,
				message:
					"Chegou uma nova informação sobre esta entrega. Pode retornar para a loja?",
			},
			crypto.randomUUID(),
		);
	}
}
export { LocalContactService, DemoError };
export type { DemoScenario };
