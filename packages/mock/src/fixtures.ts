import { type Contact, type ContactEvent, Participants } from "@chama/domain";

// Uneven days, store participation and response times make the charts useful.
// Examples are closed; visitors create live requests deliberately.
const DailyStores = [
	[0, 0, 1, 2, 0],
	[1, 2, 1],
	[0, 0, 0, 1, 1, 2],
	[2, 0],
	[0, 1, 2, 0, 0, 1, 0],
	[1, 1, 2, 0],
	[2],
	[0, 2, 0, 1, 0],
	[1, 0, 1],
	[2, 0, 1, 0, 2, 0, 1, 0],
	[1, 2],
	[0, 0, 1, 2, 0, 1],
	[2, 2, 0, 1],
	[0, 1, 0, 2],
];
const Names = [
	"Marina",
	"Bruno",
	"Ana",
	"Carla",
	"João",
	"Rafaela",
	"Leandro",
	"Beatriz",
];
const Messages = [
	"Pode retornar para combinar o acesso pela entrada lateral?",
	"O cliente vai receber na portaria. Pode confirmar o horário?",
	"Tenho o número do apartamento. Pode retornar para a loja?",
	"O acesso principal está fechado. Vamos combinar outro ponto de encontro?",
	"Pode confirmar com a loja onde o pedido será entregue?",
	"Precisamos ajustar a orientação de chegada. Pode retornar?",
	"O cliente mudou o ponto de encontro. Preciso passar a nova orientação.",
	"A recepção pediu o nome de quem vai retirar. Pode falar com a loja?",
];
const ResponseMinutes = [4, 8, 12, 18, 26, 7, 15, 22, 10, 31, 6, 42];

function seedContacts(): Contact[] {
	const now = Date.now();
	let sequence = 0;
	return DailyStores.flatMap((stores, day) =>
		stores.map((storeIndex, slot): Contact => {
			const sample = sequence++;
			const pair = Participants[storeIndex];
			const id = `CH-${String(sample * 2 + 2).padStart(4, "0")}`;
			// Stable offsets avoid synchronized times; all events precede the seed clock.
			const created =
				now - (day * 1440 + 75 + slot * 83 + ((day * 37) % 120)) * 60000;
			const at = (minutes: number) =>
				new Date(created + minutes * 60000).toISOString();
			const response =
				ResponseMinutes[(sample + storeIndex) % ResponseMinutes.length];
			const automatic = day >= 2 && sample % 7 === 0;
			const dismissed = sample % 11 === 3;
			const legacy = sample % 19 === 8;
			const reopened = !automatic && !dismissed && !legacy && sample % 9 === 4;
			const events: ContactEvent[] = [];
			const add = (
				kind: ContactEvent["kind"],
				minutes: number,
				actor: string,
				comment?: string,
			) => {
				events.push({
					id: `seed:${id}:${events.length}`,
					kind,
					at: at(minutes),
					actor,
					...(comment ? { comment } : {}),
				});
			};
			add("created", 0, pair.store);
			add("notified", 0, "Aviso interno simulado");
			if (reopened) {
				add("courier_confirmed", 3, pair.courier);
				add(
					"reopened",
					5,
					pair.store,
					"Ainda preciso combinar o portão de entrada.",
				);
			}
			if (!dismissed)
				add(legacy ? "confirmed" : "courier_confirmed", response, pair.courier);
			const closeMinutes = dismissed
				? 9
				: automatic
					? response + 1440
					: legacy
						? response
						: response + 6 + (sample % 8);
			if (!legacy)
				add(
					dismissed
						? "store_dismissed"
						: automatic
							? "auto_closed"
							: "store_finalized",
					closeMinutes,
					automatic ? "Sistema" : pair.store,
					dismissed
						? "Já consegui resolver com o cliente."
						: automatic
							? undefined
							: "Orientação alinhada; não preciso de outro retorno.",
				);
			return {
				id,
				reference: String(1040 + storeIndex * 1000 + sample * 7),
				storeId: pair.id,
				courierId: pair.courierId,
				store: pair.store,
				courier: pair.courier,
				phone: pair.phone,
				contactName: Names[(sample + storeIndex * 2) % Names.length],
				message: Messages[(sample + day) % Messages.length],
				status: "closed",
				closureKind: dismissed
					? "store_dismissed"
					: automatic
						? "automatic"
						: legacy
							? "legacy_attended"
							: "store_confirmed",
				courierConfirmedAt: dismissed ? null : at(response),
				storeReviewDeadlineAt: dismissed || legacy ? null : at(response + 1440),
				version: events.filter(
					(event) => !["created", "notified"].includes(event.kind),
				).length,
				operationSessionId: "00000000-0000-4000-8000-000000000000",
				closedAt: at(closeMinutes),
				createdAt: at(0),
				attendedAt: dismissed ? null : at(response),
				events,
			};
		}),
	).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}
export { seedContacts };
