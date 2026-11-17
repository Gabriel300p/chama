import { type Contact, Participants } from "@chama/domain";

const Examples = [
	["esquina", 1040, "Marina", "Pode me ligar para combinar a entrada lateral?"],
	[
		"central",
		2085,
		"Bruno",
		"O cliente vai receber na portaria. Pode confirmar o horário?",
	],
	[
		"jardim",
		3016,
		"Ana",
		"Tenho o número do apartamento. Pode retornar para a loja?",
	],
] as const;
const Names = ["Marina", "Bruno", "Ana", "Carla", "João", "Rafaela"];
const Messages = [
	"Pode retornar para combinar o acesso pela entrada lateral?",
	"O cliente vai receber na portaria. Pode confirmar o horário?",
	"Tenho o número do apartamento. Pode retornar para a loja?",
	"O acesso principal está fechado. Vamos combinar outro ponto de encontro?",
	"Pode confirmar com a loja onde o pedido será entregue?",
	"Precisamos ajustar a orientação de chegada. Pode retornar?",
];
const ResponseMinutes = [4, 8, 12, 18, 26, 7, 15, 22, 10, 31];

// Twenty completed conversations per store, spread across fourteen days.
// Pending requests are created only by an explicit test action/scenario.
function seedContacts(): Contact[] {
	const now = Date.now();
	return Array.from({ length: 20 }, (_, sample) =>
		Examples.map<Contact>(
			([storeId, reference, contactName, message], index) => {
				const pair = Participants.find(
					(participant) => participant.id === storeId,
				);
				if (!pair) throw new Error("Loja de exemplo inválida");
				const day = sample % 14;
				const ageMinutes =
					day * 1440 +
					Math.floor(sample / 14) * 180 +
					45 +
					index * 15 +
					(day % 3) * 30;
				const createdAt = new Date(now - ageMinutes * 60000).toISOString();
				const responseMinutes =
					ResponseMinutes[(sample + index * 3) % ResponseMinutes.length];
				const attendedAt = new Date(
					Date.parse(createdAt) + responseMinutes * 60000,
				).toISOString();
				return {
					id: `CH-${String((sample * 3 + index) * 2 + 2).padStart(4, "0")}`,
					reference: String(reference + sample),
					storeId,
					courierId: pair.courierId,
					store: pair.store,
					courier: pair.courier,
					phone: pair.phone,
					contactName:
						sample === 0 ? contactName : Names[(sample + index) % Names.length],
					message:
						sample === 0
							? message
							: Messages[(sample + index) % Messages.length],
					status: "closed",
					closureKind: "legacy_attended",
					courierConfirmedAt: attendedAt,
					storeReviewDeadlineAt: null,
					version: 0,
					operationSessionId: "00000000-0000-4000-8000-000000000000",
					closedAt: attendedAt,
					createdAt,
					attendedAt,
					events: [
						{
							id: `seed:${sample}:${index}:created`,
							kind: "created",
							at: createdAt,
							actor: pair.store,
						},
						{
							id: `seed:${sample}:${index}:notified`,
							kind: "notified",
							at: createdAt,
							actor: "Aviso interno simulado",
						},
						{
							id: `seed:${sample}:${index}:confirmed`,
							kind: "confirmed",
							at: attendedAt,
							actor: pair.courier,
						},
					],
				};
			},
		),
	)
		.flat()
		.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}
export { seedContacts };
