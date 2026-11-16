import { type Contact, Participants } from "@chama/domain";

// One pending request and one completed conversation per store.
const Examples = [
	[
		"esquina",
		"1042",
		"1040",
		"Marina",
		24,
		"Pode me ligar para combinar a entrada lateral?",
	],
	[
		"central",
		"2088",
		"2085",
		"Bruno",
		18,
		"O cliente vai receber na portaria. Pode confirmar o horário?",
	],
	[
		"jardim",
		"3021",
		"3016",
		"Ana",
		7,
		"Tenho o número do apartamento. Pode retornar para a loja?",
	],
	[
		"buzina",
		"4052",
		"4050",
		"Carla",
		12,
		"A recepção mudou. Pode me ligar antes de chegar?",
	],
	[
		"patties",
		"5093",
		"5090",
		"Diego",
		3,
		"O cliente alterou o ponto de encontro. Pode me ligar?",
	],
] as const;

function seedContacts(): Contact[] {
	const now = Date.now();
	return Examples.flatMap(
		(
			[
				storeId,
				pendingReference,
				attendedReference,
				contactName,
				minutes,
				message,
			],
			index,
		) => {
			const pair = Participants.find(
				(participant) => participant.id === storeId,
			);
			if (!pair) throw new Error("Loja de exemplo inválida");
			return (["pending", "attended"] as const).map<Contact>(
				(status, offset) => {
					const createdAt = new Date(
						now - (status === "pending" ? minutes : 45 + index * 15) * 60000,
					).toISOString();
					const attendedAt =
						status === "attended"
							? new Date(Date.parse(createdAt) + 8 * 60000).toISOString()
							: null;
					return {
						id: `CH-${String(index * 2 + offset + 1).padStart(4, "0")}`,
						reference:
							status === "pending" ? pendingReference : attendedReference,
						storeId,
						courierId: pair.courierId,
						store: pair.store,
						courier: pair.courier,
						phone: pair.phone,
						contactName,
						message,
						status,
						createdAt,
						attendedAt,
						events: [
							{ kind: "created", at: createdAt, actor: pair.store },
							{
								kind: "notified",
								at: createdAt,
								actor: "Aviso interno simulado",
							},
							...(attendedAt
								? [
										{
											kind: "confirmed" as const,
											at: attendedAt,
											actor: pair.courier,
										},
									]
								: []),
						],
					};
				},
			);
		},
	);
}
export { seedContacts };
