import { describe, expect, it } from "vitest";
import type { CreateInput } from "../src/domain/contracts";
import { PrototypeScenario } from "./scenario";

function command(
	service: PrototypeScenario,
	changes: Partial<CreateInput> = {},
): CreateInput {
	return {
		sessionId: service.getScenario().sessionId,
		storeId: "esquina",
		operationId: crypto.randomUUID(),
		data: {
			reference: "0",
			phone: "(11) 90000-0001",
			contactName: "",
			message: "Preciso combinar o acesso à loja.",
		},
		...changes,
	};
}
describe("Mock compartilhado da prévia", () => {
	it("isola duplas, mantém zero e não expõe telefone interno", () => {
		const service = new PrototypeScenario();
		const created = service.create(command(service));
		expect(created.reference).toBe("0");
		expect(created).not.toHaveProperty("driverPhone");
		expect(service.list("courier", "rafael").contacts[0].id).toBe(created.id);
		expect(service.list("courier", "luana").contacts).toHaveLength(0);
		expect(service.list("store", "central").contacts).toHaveLength(0);
	});
	it("reconhece a mesma tentativa inclusive após resposta incerta", () => {
		const service = new PrototypeScenario();
		const input = command(service);
		service.control({ action: "fault", fault: "uncertain" });
		expect(() => service.create(input)).toThrow("Não recebemos a confirmação");
		const retried = service.create(input);
		expect(service.create(input).id).toBe(retried.id);
		expect(service.list("store", "esquina").contacts).toHaveLength(1);
	});
	it("distingue repetição consciente de retry e compara referência literalmente", () => {
		const service = new PrototypeScenario();
		const input = command(service);
		service.create(input);
		expect(() => service.create(command(service))).toThrow("já tem um contato");
		service.create(command(service, { allowDuplicate: true }));
		for (const reference of ["001", "1", "ABC", "abc"])
			service.create(command(service, { data: { ...input.data, reference } }));
		expect(service.list("store", "esquina").contacts).toHaveLength(6);
		expect(() =>
			service.create(
				command(service, { data: { ...input.data, reference: " ABC " } }),
			),
		).toThrow("já tem um contato");
	});
	it("falha de criação não cria registro e permite recuperar a mesma tentativa", () => {
		const service = new PrototypeScenario();
		const input = command(service);
		service.control({ action: "fault", fault: "create" });
		expect(() => service.create(input)).toThrow("Não foi possível enviar");
		expect(service.list("store", "esquina").contacts).toHaveLength(0);
		service.create(input);
		expect(service.list("store", "esquina").contacts).toHaveLength(1);
	});
	it("revalida pausa por loja e preserva os contatos anteriores", () => {
		const service = new PrototypeScenario();
		service.create(command(service));
		service.control({ action: "pause", storeId: "esquina" });
		expect(() =>
			service.create(command(service, { allowDuplicate: true })),
		).toThrow("pausadas");
		service.create(command(service, { storeId: "central" }));
		expect(service.list("store", "esquina").contacts).toHaveLength(1);
		service.control({ action: "pause", storeId: "esquina" });
		service.create(command(service, { allowDuplicate: true }));
		expect(service.list("store", "esquina").contacts).toHaveLength(2);
	});
	it("só aceita confirmação do entregador vinculado; repetição não muda horário", () => {
		const service = new PrototypeScenario();
		const created = service.create(command(service));
		const sessionId = service.getScenario().sessionId;
		expect(() =>
			service.attend(created.id, { sessionId, courierId: "luana" }),
		).toThrow("não pertence");
		expect(service.list("store", "esquina").contacts[0].status).toBe(
			"pendente",
		);
		const attended = service.attend(created.id, {
			sessionId,
			courierId: "rafael",
		});
		expect(
			service.attend(created.id, { sessionId, courierId: "rafael" }).attendedAt,
		).toBe(attended.attendedAt);
	});
	it("falha de confirmação preserva pendência", () => {
		const service = new PrototypeScenario();
		const created = service.create(command(service));
		service.control({ action: "fault", fault: "attendance" });
		expect(() =>
			service.attend(created.id, {
				sessionId: service.getScenario().sessionId,
				courierId: "rafael",
			}),
		).toThrow("continua pendente");
		expect(service.list("store", "esquina").contacts[0].status).toBe(
			"pendente",
		);
	});
	it("reinício invalida comandos e dados antigos", () => {
		const service = new PrototypeScenario();
		const input = command(service);
		service.create(input);
		service.control({ action: "reset" });
		expect(service.getScenario().sessionId).not.toBe(input.sessionId);
		expect(() => service.create(input)).toThrow("reiniciado");
		expect(service.list("store", "esquina").contacts).toHaveLength(0);
	});
});
