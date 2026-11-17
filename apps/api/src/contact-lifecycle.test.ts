import type { AddressInfo } from "node:net";
import { ContactStore } from "@chama/mock";
import { HttpContactService } from "@chama/transport";
import { afterEach, expect, it, vi } from "vitest";
import { createContactServer } from "./server";

let app: ReturnType<typeof createContactServer>;
afterEach(async () => {
	if (app) await app.close();
	vi.useRealTimers();
});
async function setup() {
	let now = Date.parse("2026-11-17T12:00:00Z");
	app = createContactServer({
		store: new ContactStore([], Infinity, () => now),
		now: () => now,
	});
	await new Promise<void>((resolve) =>
		app.server.listen(0, "127.0.0.1", resolve),
	);
	const base = `http://127.0.0.1:${(app.server.address() as AddressInfo).port}/api`;
	return {
		base,
		loja: new HttpContactService(base),
		courier: new HttpContactService(base),
		admin: new HttpContactService(base),
		advance: (ms: number) => {
			now += ms;
		},
	};
}
const data = {
	reference: "B11",
	phone: "11900000001",
	contactName: "Ana",
	message: "Combinar o acesso.",
};
it("compartilha retorno, decisão, reabertura e recibos entre os três consumidores", async () => {
	const { loja, courier, admin } = await setup();
	const contact = await loja.create("esquina", data, "create");
	await courier.list();
	const input = {
		courierId: contact.courierId,
		expectedVersion: 0,
		operationId: "confirm",
		sessionId: contact.operationSessionId,
	};
	const informed = await courier.confirmReturn(contact.id, input);
	expect((await loja.list())[0]).toMatchObject({
		status: "awaiting_store",
		version: 1,
	});
	const decision = {
		storeId: contact.storeId,
		expectedVersion: 1,
		operationId: "finalize",
		sessionId: contact.operationSessionId,
		comment: "Combinamos o acesso",
	};
	const closed = await loja.finalize(contact.id, decision);
	expect((await admin.list())[0]).toEqual(closed.contact);
	const reopened = await loja.reopen(contact.id, {
		...decision,
		expectedVersion: 2,
		operationId: "reopen",
		comment: "Preciso falar novamente",
	});
	expect((await courier.list())[0]).toMatchObject({
		status: "pending",
		version: 3,
		createdAt: contact.createdAt,
	});
	const replay = await courier.confirmReturn(contact.id, input);
	expect(replay.eventId).toBe(informed.eventId);
	expect(replay.contact).toEqual(reopened.contact);
	await expect(
		courier.confirmReturn(contact.id, { ...input, operationId: "stale" }),
	).rejects.toMatchObject({ code: "stale_contact" });
	expect((await admin.list())[0].events).toHaveLength(5);
});
it("liquida prazos em leitura e protege a pausa do handoff inclusive contra o relógio", async () => {
	const { loja, courier, admin, advance } = await setup();
	const contact = await loja.create("esquina", data, "create");
	await courier.confirmReturn(contact.id, {
		courierId: contact.courierId,
		expectedVersion: 0,
		operationId: "confirm",
		sessionId: contact.operationSessionId,
	});
	const snapshot = app.suspendWrites();
	advance(24 * 3600000 + 60000);
	expect((await admin.list())[0].status).toBe("awaiting_store");
	await expect(
		loja.create("esquina", { ...data, reference: "other" }, "blocked"),
	).rejects.toMatchObject({ code: "unavailable" });
	expect(app.store.handoffSnapshot()).toEqual(snapshot);
	app.resumeWrites();
	const automatic = (await admin.list())[0];
	expect(automatic).toMatchObject({
		status: "closed",
		closureKind: "automatic",
		closedAt: snapshot.contacts[0].storeReviewDeadlineAt,
	});
	expect(automatic.events.filter((e) => e.kind === "auto_closed")).toHaveLength(
		1,
	);
});
it("bloqueia protocolo anterior e rotas antigas sem modificar contatos", async () => {
	const { base, loja } = await setup();
	const contact = await loja.create("esquina", data, "create");
	for (const path of ["/contacts", "/settings", "/events"]) {
		const response = await fetch(`${base}${path}`, {
			headers: { "X-Chama-Protocol": "2" },
		});
		expect(response.status).toBe(426);
		expect(await response.json()).toMatchObject({
			message: expect.stringContaining("Recarregue"),
		});
	}
	for (const action of ["confirm", "returns"]) {
		const response = await fetch(`${base}/contacts/${contact.id}/${action}`, {
			method: "POST",
			headers: { "X-Chama-Protocol": "3", "Content-Type": "application/json" },
			body: "{}",
		});
		expect(response.status).toBe(426);
	}
	expect(await loja.list()).toEqual([contact]);
});

it("encerra por varredura mesmo sem leituras e não duplica o evento", async () => {
	vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
	const { loja, courier, advance } = await setup();
	const contact = await loja.create("esquina", data, "create");
	await courier.confirmReturn(contact.id, {
		courierId: contact.courierId,
		sessionId: contact.operationSessionId,
		expectedVersion: 0,
		operationId: "confirm",
	});
	advance(24 * 3600000);
	expect(app.store.list()[0].status).toBe("awaiting_store");
	await vi.advanceTimersByTimeAsync(60000);
	expect(app.store.list()[0]).toMatchObject({
		status: "closed",
		closureKind: "automatic",
	});
	await vi.advanceTimersByTimeAsync(60000);
	expect(
		app.store.list()[0].events.filter((event) => event.kind === "auto_closed"),
	).toHaveLength(1);
});
