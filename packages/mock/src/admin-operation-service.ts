import {
	type AdminOperationService,
	type AdminOperationSettings,
	type AvailabilityChange,
	attentionMinutesSchema,
	availabilityChangeSchema,
	DEFAULT_ATTENTION_MINUTES,
	Participants,
} from "@chama/domain";

type AdminSettingsScenario = "normal" | "read-error" | "save-error" | "slow";
/** Admin-only scenario: changing availability does not modify ContactService. */
class LocalAdminOperationService implements AdminOperationService {
	private settings: AdminOperationSettings = {
		attentionMinutes: DEFAULT_ATTENTION_MINUTES,
		stores: Participants.map((pair) => ({
			storeId: pair.id,
			paused: false,
			reason: null,
		})),
	};
	private readFault: boolean;
	private saveFault: boolean;
	constructor(private scenario: AdminSettingsScenario = "normal") {
		this.readFault = scenario === "read-error";
		this.saveFault = scenario === "save-error";
	}
	private async wait() {
		await new Promise((resolve) =>
			setTimeout(resolve, this.scenario === "slow" ? 1600 : 350),
		);
	}
	private async prepareWrite() {
		await this.wait();
		if (this.saveFault) {
			this.saveFault = false;
			throw new Error("Não foi possível salvar. Tente novamente.");
		}
	}
	async read() {
		await this.wait();
		if (this.readFault) {
			this.readFault = false;
			throw new Error("Não foi possível carregar as configurações.");
		}
		return structuredClone(this.settings);
	}
	async setAvailability(input: AvailabilityChange) {
		const change = availabilityChangeSchema.parse(input);
		await this.prepareWrite();
		const store = this.settings.stores.find(
			(item) => item.storeId === change.storeId,
		);
		if (!store) throw new Error("Loja não encontrada.");
		store.paused = change.paused;
		store.reason = change.paused ? change.reason : null;
		return structuredClone(store);
	}
	async setAttentionMinutes(value: number) {
		const minutes = attentionMinutesSchema.parse(value);
		await this.prepareWrite();
		this.settings.attentionMinutes = minutes;
		return minutes;
	}
}
export { LocalAdminOperationService };
export type { AdminSettingsScenario };
