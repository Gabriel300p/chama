import { randomUUID } from "node:crypto";
import type {
	AttendanceInput,
	CreateInput,
	Fault,
	Pair,
	PrototypeContact,
	Role,
} from "../src/domain/contracts";
import { AttendanceSchema, CreateSchema } from "../src/domain/contracts";

const Pairs: Pair[] = [
	{
		id: "esquina",
		storeName: "Loja da Esquina",
		courierId: "rafael",
		courierName: "Rafael Oliveira",
		phone: "11900000001",
	},
	{
		id: "central",
		storeName: "Mercado Central",
		courierId: "luana",
		courierName: "Luana Santos",
		phone: "11900000002",
	},
];
class ScenarioError extends Error {
	constructor(
		message: string,
		readonly status = 400,
		readonly code = "INVALID",
		readonly existingId?: string,
	) {
		super(message);
	}
}
class PrototypeScenario {
	private sessionId = randomUUID();
	private contacts: PrototypeContact[] = [];
	private operations = new Map<
		string,
		{ fingerprint: string; contact: PrototypeContact }
	>();
	private paused = new Set<string>();
	private sequence = 0;
	private fault: Fault = "none";
	getScenario() {
		return {
			sessionId: this.sessionId,
			pairs: Pairs,
			paused: [...this.paused],
		};
	}
	private pair(role: Role, id: string) {
		const pair = Pairs.find((item) =>
			role === "store" ? item.id === id : item.courierId === id,
		);
		if (!pair)
			throw new ScenarioError(
				"Selecione um participante do cenário.",
				404,
				"IDENTITY",
			);
		return pair;
	}
	private validSession(sessionId: string) {
		if (sessionId !== this.sessionId)
			throw new ScenarioError(
				"O cenário foi reiniciado. Atualize antes de tentar novamente.",
				409,
				"SESSION",
			);
	}
	private consume(fault: Fault) {
		if (this.fault !== fault) return false;
		this.fault = "none";
		return true;
	}
	list(role: Role, id: string) {
		const pair = this.pair(role, id);
		if (this.consume("query"))
			throw new ScenarioError(
				"Não foi possível atualizar os contatos. Tente novamente.",
				503,
				"QUERY",
			);
		return {
			sessionId: this.sessionId,
			contacts: this.contacts.filter((item) => item.storeId === pair.id),
		};
	}
	create(input: CreateInput) {
		const command = CreateSchema.parse(input);
		this.validSession(command.sessionId);
		const pair = this.pair("store", command.storeId);
		const fingerprint = JSON.stringify({
			storeId: pair.id,
			data: command.data,
			allowDuplicate: command.allowDuplicate,
		});
		const key = `${this.sessionId}:${pair.id}:${command.operationId}`;
		const previous = this.operations.get(key);
		if (previous) {
			if (previous.fingerprint !== fingerprint)
				throw new ScenarioError(
					"Os dados desta tentativa mudaram. Confira o formulário.",
					409,
					"OPERATION",
				);
			return previous.contact;
		}
		if (this.paused.has(pair.id))
			throw new ScenarioError(
				"Novas solicitações estão pausadas nesta loja. Seus dados foram mantidos.",
				409,
				"PAUSED",
			);
		const duplicate = this.contacts.find(
			(item) =>
				item.storeId === pair.id &&
				item.reference === command.data.reference &&
				item.status === "pendente",
		);
		if (duplicate && !command.allowDuplicate)
			throw new ScenarioError(
				"Esta referência já tem um contato aguardando retorno.",
				409,
				"DUPLICATE",
				duplicate.id,
			);
		if (this.consume("create"))
			throw new ScenarioError(
				"Não foi possível enviar. Seus dados foram mantidos para tentar novamente.",
				503,
				"CREATE",
			);
		const now = new Date().toISOString();
		this.sequence += 1;
		const contact: PrototypeContact = {
			...command.data,
			id: randomUUID(),
			code: `CH-${String(this.sequence).padStart(4, "0")}`,
			storeId: pair.id,
			courierId: pair.courierId,
			storeName: pair.storeName,
			driverName: pair.courierName,
			createdAt: now,
			notifiedAt: now,
			attendedAt: null,
			status: "pendente",
		};
		this.contacts = [...this.contacts, contact];
		this.operations.set(key, { fingerprint, contact });
		if (this.consume("uncertain"))
			throw new ScenarioError(
				"Não recebemos a confirmação do envio. Tente novamente para conferir o resultado, sem duplicar a solicitação.",
				503,
				"UNCERTAIN",
			);
		return contact;
	}
	attend(id: string, input: AttendanceInput) {
		const command = AttendanceSchema.parse(input);
		this.validSession(command.sessionId);
		const pair = this.pair("courier", command.courierId);
		const contact = this.contacts.find(
			(item) => item.id === id && item.storeId === pair.id,
		);
		if (!contact)
			throw new ScenarioError(
				"Este contato não pertence à sua lista atual.",
				404,
				"CONTACT",
			);
		if (contact.status === "atendida") return contact;
		if (this.consume("attendance"))
			throw new ScenarioError(
				"Não foi possível confirmar. O contato continua pendente.",
				503,
				"ATTENDANCE",
			);
		const result: PrototypeContact = {
			...contact,
			status: "atendida",
			attendedAt: new Date().toISOString(),
		};
		this.contacts = this.contacts.map((item) =>
			item.id === id ? result : item,
		);
		return result;
	}
	control(input: { action: string; storeId?: string; fault?: Fault }) {
		if (input.action === "reset" || input.action === "seed") {
			this.sessionId = randomUUID();
			this.contacts = [];
			this.operations.clear();
			this.paused.clear();
			this.sequence = 0;
			this.fault = "none";
			if (input.action === "seed") {
				for (const [index, reference] of ["1042", "1043", "1044"].entries()) {
					const contact = this.create({
						sessionId: this.sessionId,
						storeId: "esquina",
						operationId: randomUUID(),
						data: {
							reference,
							contactName: "Marina",
							phone: Pairs[0].phone,
							message:
								"Precisamos combinar o acesso pela entrada lateral da loja.",
						},
					});
					this.contacts = this.contacts.map((item) =>
						item.id === contact.id
							? {
									...item,
									createdAt: new Date(
										Date.now() - (18 - index * 4) * 60000,
									).toISOString(),
								}
							: item,
					);
					if (index === 2)
						this.attend(contact.id, {
							sessionId: this.sessionId,
							courierId: "rafael",
						});
				}
			}
			return this.getScenario();
		}
		if (input.action === "pause" && input.storeId) {
			this.pair("store", input.storeId);
			if (this.paused.has(input.storeId)) this.paused.delete(input.storeId);
			else this.paused.add(input.storeId);
			return this.getScenario();
		}
		if (input.action === "fault" && input.fault) {
			this.fault = input.fault;
			return this.getScenario();
		}
		throw new ScenarioError("Controle de demonstração inválido.");
	}
}
export { Pairs, PrototypeScenario, ScenarioError };
