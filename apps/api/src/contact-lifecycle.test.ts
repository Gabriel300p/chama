import type { AddressInfo } from "node:net";
import { ContactStore } from "@chama/mock";
import { HttpContactService } from "@chama/transport";
import { afterEach, expect, it } from "vitest";
import { createContactServer } from "./server";

let app: ReturnType<typeof createContactServer>;
afterEach(async () => {
	if (app) await app.close();
});
async function setup() {
	app = createContactServer({ store: new ContactStore([]) });
	await new Promise<void>((resolve) =>
		app.server.listen(0, "127.0.0.1", resolve),
	);
	const base = `http://127.0.0.1:${(app.server.address() as AddressInfo).port}/api`;
	return {
		base,
		loja: new HttpContactService(base),
		courier: new HttpContactService(base),
		admin: new HttpContactService(base),
	};
}
const data = {
	reference: "B11",
	phone: "11900000001",
	contactName: "Ana",
	message: "Combinar o acesso.",
};
it("compartilha tentativa, dispensa, contestação e recibos entre os três consumidores", async () => {
	const { loja, courier, admin } = await setup();
	const contact = await loja.create("esquina", data, "create");
	await courier.list();
	const input = {
		courierId: contact.courierId,
		expectedVersion: 0,
		operationId: "attempt",
		sessionId: contact.operationSessionId,
		outcome: "no_answer" as const,
		comment: "Tentei duas vezes",
	};
	await courier.recordReturn(contact.id, input);
	expect((await loja.list())[0]).toMatchObject({
		status: "pending",
		version: 1,
	});
	const closeInput = {
		...input,
		expectedVersion: 1,
		operationId: "dismiss",
		outcome: "no_longer_needed" as const,
	};
	const closed = await courier.recordReturn(contact.id, closeInput);
	expect((await admin.list())[0]).toEqual(closed.contact);
	const reopened = await loja.reopen(contact.id, {
		storeId: contact.storeId,
		expectedVersion: 2,
		operationId: "reopen",
		sessionId: contact.operationSessionId,
		reason: "not_dismissed",
		comment: "Não pedi a dispensa",
	});
	expect((await courier.list())[0]).toMatchObject({
		status: "pending",
		version: 3,
		createdAt: contact.createdAt,
	});
	const replay = await courier.recordReturn(contact.id, closeInput);
	expect(replay.eventId).toBe(closed.eventId);
	expect(replay.contact).toEqual(reopened.contact);
	await expect(
		courier.recordReturn(contact.id, { ...input, operationId: "stale" }),
	).rejects.toMatchObject({ code: "stale_contact" });
	await expect(
		loja.reopen(contact.id, {
			storeId: contact.storeId,
			expectedVersion: 3,
			operationId: "again",
			sessionId: contact.operationSessionId,
			reason: "not_received",
			comment: "",
		}),
	).rejects.toMatchObject({ code: "stale_contact" });
	expect((await admin.list())[0].events).toHaveLength(5);
});
it("bloqueia consumidores antigos e a antiga confirmação sem modificar contatos", async () => {
	const { base, loja } = await setup();
	const contact = await loja.create("esquina", data, "create");
	for (const path of ["/contacts", "/settings", "/events"]) {
		const response = await fetch(`${base}${path}`);
		expect(response.status).toBe(426);
		expect(await response.json()).toMatchObject({
			code: "unavailable",
			message: expect.stringContaining("Recarregue"),
		});
	}
	const response = await fetch(`${base}/contacts/${contact.id}/confirm`, {
		method: "POST",
		headers: { "X-Chama-Protocol": "2", "Content-Type": "application/json" },
		body: JSON.stringify({
			courierId: contact.courierId,
			sessionId: contact.operationSessionId,
		}),
	});
	expect(response.status).toBe(426);
	expect(await loja.list()).toEqual([contact]);
});
it("suspende escritas para capturar um handoff consistente e pode retomá-las", async () => {
	const { loja } = await setup();
	await loja.list();
	const snapshot = app.suspendWrites();
	await expect(loja.create("esquina", data, "create")).rejects.toMatchObject({
		code: "unavailable",
	});
	expect(app.store.handoffSnapshot()).toEqual(snapshot);
	app.resumeWrites();
	expect((await loja.create("esquina", data, "create")).status).toBe("pending");
});
