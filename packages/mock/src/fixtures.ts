import { type Contact, Participants } from "@chama/domain";

const Examples = [
	[
		"1042",
		"esquina",
		24,
		"O cliente pediu para receber pela entrada lateral. Pode me ligar para combinarmos?",
		"Marina",
		"pending",
	],
	[
		"1043",
		"esquina",
		12,
		"O número do apartamento não está no pedido. Tenho a informação aqui na loja.",
		"Marina",
		"pending",
	],
	[
		"2087",
		"central",
		18,
		"O cliente avisou que estará na portaria. Precisamos combinar o horário.",
		"Bruno",
		"pending",
	],
	[
		"1040",
		"esquina",
		47,
		"Precisamos confirmar um detalhe do endereço antes da entrega.",
		"Marina",
		"attended",
	],
	[
		"2085",
		"central",
		65,
		"A entrega deve ser recebida na recepção do prédio.",
		"Bruno",
		"attended",
	],
	[
		"1038",
		"esquina",
		83,
		"O cliente solicitou uma alteração no ponto de encontro.",
		"Marina",
		"attended",
	],
] as const;
function seedContacts(): Contact[] {
	const recent = Examples.map<Contact>(
		([reference, storeId, minutes, message, contactName, status], index) => {
			const pair = Participants.find((p) => p.id === storeId);
			if (!pair) throw new Error("Dupla de exemplo inválida");
			const createdAt = new Date(Date.now() - minutes * 60000).toISOString();
			const attendedAt =
				status === "attended"
					? new Date(Date.parse(createdAt) + 8 * 60000).toISOString()
					: null;
			return {
				id: `CH-${String(index + 1).padStart(4, "0")}`,
				reference,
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
					{ kind: "notified", at: createdAt, actor: "Aviso interno simulado" },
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
	const history: Contact[] = [];
	const now = new Date();
	for (let day = 1; day < 30; day += 1) {
		const count = 2 + ((day * 7) % 9);
		for (let index = 0; index < count; index += 1) {
			const pair = Participants[(day + index) % Participants.length];
			const createdAt = new Date(
				now.getTime() - day * 86400000 - index * 420000,
			).toISOString();
			const attendedAt = new Date(
				Date.parse(createdAt) + (4 + ((day + index * 3) % 22)) * 60000,
			).toISOString();
			history.push({
				id: `H-${day}-${index}`,
				reference: `${3000 + day * 20 + index}`,
				storeId: pair.id,
				courierId: pair.courierId,
				store: pair.store,
				courier: pair.courier,
				phone: pair.phone,
				contactName: pair.id === "esquina" ? "Marina" : "Bruno",
				message: "Combinamos o acesso ao endereço com o entregador.",
				status: "attended",
				createdAt,
				attendedAt,
				events: [
					{ kind: "created", at: createdAt, actor: pair.store },
					{ kind: "notified", at: createdAt, actor: "Aviso interno simulado" },
					{ kind: "confirmed", at: attendedAt, actor: pair.courier },
				],
			});
		}
	}
	return [...recent, ...history];
}
export { seedContacts };
