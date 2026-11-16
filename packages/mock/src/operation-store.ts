import {
	type AdminOperationSettings,
	type AvailabilityChange,
	attentionMinutesSchema,
	availabilityChangeSchema,
	ContactServiceError,
	DEFAULT_ATTENTION_MINUTES,
	Participants,
} from "@chama/domain";

class OperationStore {
	private settings!: AdminOperationSettings;
	constructor() {
		this.reset();
	}
	reset() {
		this.settings = {
			attentionMinutes: DEFAULT_ATTENTION_MINUTES,
			stores: Participants.map(({ id }) => ({
				storeId: id,
				paused: false,
				reason: null,
			})),
		};
	}
	read() {
		return structuredClone(this.settings);
	}
	setAvailability(input: AvailabilityChange) {
		const change = availabilityChangeSchema.parse(input);
		const store = this.settings.stores.find(
			(item) => item.storeId === change.storeId,
		);
		if (!store)
			throw new ContactServiceError(
				"Loja não encontrada.",
				undefined,
				"not_found",
			);
		store.paused = change.paused;
		store.reason = change.paused ? change.reason : null;
		return structuredClone(store);
	}
	setAttentionMinutes(minutes: number) {
		this.settings.attentionMinutes = attentionMinutesSchema.parse(minutes);
		return this.settings.attentionMinutes;
	}
	assertAvailable(storeId: string) {
		const store = this.settings.stores.find((item) => item.storeId === storeId);
		if (store?.paused)
			throw new ContactServiceError(
				`Novas solicitações desta loja estão pausadas. ${store.reason ?? ""} Seu rascunho foi preservado.`,
				undefined,
				"paused",
			);
	}
}
export { OperationStore };
