import { type Contact, Participants } from "@chama/domain";

// A completed conversation per store; new requests only appear through testing.
const Examples = [
	[
		"esquina",
		"1040",
		"Marina",
		"Pode me ligar para combinar a entrada lateral?",
	],
	[
		"central",
		"2085",
		"Bruno",
		"O cliente vai receber na portaria. Pode confirmar o horário?",
	],
	[
		"jardim",
		"3016",
		"Ana",
		"Tenho o número do apartamento. Pode retornar para a loja?",
	],
] as const;

function seedContacts(): Contact[] {
	const now = Date.now();
	return Examples.map(([storeId, reference, contactName, message], index) => {
		const pair = Participants.find((participant) => participant.id === storeId);
		if (!pair) throw new Error("Loja de exemplo inválida");
		const createdAt = new Date(now - (45 + index * 15) * 60000).toISOString();
		const attendedAt = new Date(
			Date.parse(createdAt) + 8 * 60000,
		).toISOString();
		return {
			id: `CH-${String(index * 2 + 2).padStart(4, "0")}`,
			reference,
			storeId,
			courierId: pair.courierId,
			store: pair.store,
			courier: pair.courier,
			phone: pair.phone,
			contactName,
			message,
			status: "attended",
			createdAt,
			attendedAt,
			events: [
				{ kind: "created", at: createdAt, actor: pair.store },
				{ kind: "notified", at: createdAt, actor: "Aviso interno simulado" },
				{ kind: "confirmed", at: attendedAt, actor: pair.courier },
			],
		};
	});
}
export { seedContacts };
