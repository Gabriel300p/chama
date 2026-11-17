import { Participants } from "@chama/domain";
import { ContactStore } from "@chama/mock";
import { subscriptionSchema } from "@chama/transport/push-protocol";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createContactServer } from "../server";
import { PushHub } from "./hub";

const subscription = (key = "a") => ({
	endpoint: `https://fcm.googleapis.com/fcm/send/${key}`,
	keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
});
const request = {
	reference: "9999",
	contactName: "Cliente privado",
	phone: "11900000001",
	message: "Observação privada de teste",
};
const servers: ReturnType<typeof createContactServer>[] = [];
afterEach(async () => {
	await Promise.all(servers.splice(0).map((app) => app.close()));
});
function setup() {
	let now = Date.now();
	const store = new ContactStore([]);
	const send = vi.fn().mockResolvedValue({ statusCode: 201 });
	const hub = new PushHub(store, { publicKey: "public-key", send }, () => now);
	const link = (storeId = "esquina", key = "a") => {
		const invitation = hub.invite(storeId, store.sessionId);
		const device = hub.redeem(invitation.token);
		hub.subscribe(device.token, subscription(key));
		return device;
	};
	return {
		store,
		hub,
		send,
		link,
		advance: (ms: number) => {
			now += ms;
		},
	};
}
describe("push delivery lifecycle", () => {
	it("keeps the store in the deep link and retries a newer device after another link expires", async () => {
		const { hub, store, send, link, advance } = setup();
		link();
		advance(2 * 60 * 60000 - 1000);
		link("central", "newer");
		store.settings.setAttentionMinutes(10000);
		send
			.mockRejectedValueOnce({ statusCode: 503 })
			.mockRejectedValueOnce({ statusCode: 503 });
		hub.created(store.create("central", request, "multiple-device-expiry"));
		await vi.waitFor(() => expect(send).toHaveBeenCalledTimes(2));
		advance(6000);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(3);
		expect(send.mock.calls[2][0].endpoint).toContain("newer");
		expect(send.mock.calls[2][1].participant).toBe("central");
	});
	it("sends only to the linked courier, without private details, and deduplicates creation", async () => {
		const { hub, store, send, link } = setup();
		link();
		Participants.push({ ...Participants[0], id: "other", courierId: "other" });
		link("other", "other");
		Participants.pop();
		const contact = store.create("esquina", request, "op-1");
		hub.created(contact);
		hub.created(contact);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(1);
		const [recipient, payload] = send.mock.calls[0];
		expect(recipient.endpoint).toContain("/a");
		expect(payload.body).toContain("9999");
		expect(JSON.stringify(payload)).not.toMatch(
			/Cliente privado|Observação privada|11900000001/,
		);
		expect(payload.sessionId).toBe(store.sessionId);
	});
	it("sends one reminder at the current Admin limit; reading does not change eligibility", async () => {
		const { hub, store, send, link, advance } = setup();
		link();
		const contact = store.create("esquina", request, "op-2");
		hub.created(contact);
		await hub.sweep();
		advance(61000);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(1);
		store.settings.setAttentionMinutes(1);
		await hub.sweep();
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(2);
		expect(send.mock.calls[1][1].title).toContain("aguarda");
		store.settings.setAttentionMinutes(2);
		advance(120000);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(2);
	});
	it("cancels a reminder after confirmation and does not replay fixtures", async () => {
		const { hub, store, send, link, advance } = setup();
		link();
		const contact = store.create("esquina", request, "op-3");
		hub.created(contact);
		await hub.sweep();
		store.recordReturn(contact.id, {
			courierId: "rafael",
			outcome: "contact_made",
			comment: "",
			expectedVersion: contact.version,
			sessionId: store.sessionId,
			operationId: crypto.randomUUID(),
		});
		advance(16 * 60000);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(1);
		expect(hub.target(store.sessionId, contact.id).reason).toBe("attended");
	});
	it("expires invitations once, subscriptions after two hours and everything on reset", async () => {
		const { hub, store, link, advance } = setup();
		const invitation = hub.invite("esquina", store.sessionId);
		advance(10 * 60000);
		expect(() => hub.redeem(invitation.token)).toThrow(/expirou/);
		const device = link();
		advance(2 * 60 * 60000);
		expect(() => hub.status(device.token)).toThrow(/expirou/);
		const next = link();
		const oldSession = store.sessionId;
		store.reset("empty");
		expect(() => hub.status(next.token)).toThrow(/expirou/);
		expect(hub.target(oldSession, "old").reason).toBe("expired");
	});
	it("rejects reuse of a redeemed invitation and moves an endpoint to only one recipient", () => {
		const { hub, store, link } = setup();
		const old = link();
		const invitation = hub.invite("central", store.sessionId);
		const current = hub.redeem(invitation.token);
		expect(() => hub.redeem(invitation.token)).toThrow(/já foi usado/);
		hub.subscribe(current.token, subscription());
		expect(hub.status(old.token).subscribed).toBe(false);
		expect(hub.status(current.token).subscribed).toBe(true);
		hub.unsubscribe(current.token);
		expect(hub.status(current.token).subscribed).toBe(false);
	});
	it("removes invalid endpoints, retries transient failure, stops retries on confirmation", async () => {
		const { hub, store, send, link, advance } = setup();
		const device = link();
		send.mockRejectedValueOnce({ statusCode: 503 });
		const contact = store.create("esquina", request, "op-4");
		hub.created(contact);
		await hub.sweep();
		advance(6000);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(2);
		send.mockRejectedValueOnce({ statusCode: 410 });
		hub.created(
			store.create("esquina", { ...request, reference: "other" }, "op-5"),
		);
		await hub.sweep();
		expect(hub.status(device.token).subscribed).toBe(false);
		link();
		send.mockRejectedValueOnce(new Error("network"));
		const next = store.create(
			"esquina",
			{ ...request, reference: "last" },
			"op-6",
		);
		hub.created(next);
		await hub.sweep();
		const count = send.mock.calls.length;
		store.recordReturn(next.id, {
			courierId: "rafael",
			outcome: "contact_made",
			comment: "",
			expectedVersion: next.version,
			sessionId: store.sessionId,
			operationId: crypto.randomUUID(),
		});
		advance(6000);
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(count);
	});
	it("rechecks session after asynchronous delivery before sending another device", async () => {
		const { hub, store, send, link } = setup();
		link();
		link("esquina", "b");
		send.mockImplementationOnce(async () => {
			store.reset("empty");
		});
		hub.created(store.create("esquina", request, "race"));
		await hub.sweep();
		expect(send).toHaveBeenCalledTimes(1);
	});
	it("blocks untrusted push endpoints and malformed encryption keys", () => {
		for (const endpoint of [
			"http://fcm.googleapis.com/send",
			"https://localhost/send",
			"https://127.0.0.1/send",
			"https://fcm.googleapis.com.evil.test/send",
			"https://fcm.googleapis.com:444/send",
			"https://user@fcm.googleapis.com/send",
		])
			expect(
				subscriptionSchema.safeParse({ ...subscription(), endpoint }).success,
			).toBe(false);
		expect(subscriptionSchema.safeParse(subscription()).success).toBe(true);
		expect(
			subscriptionSchema.safeParse({
				...subscription(),
				keys: { auth: "bad", p256dh: "bad" },
			}).success,
		).toBe(false);
	});
});
it("HTTP: invite from PC, opt-in on another device, private capability and push failure independent of creation", async () => {
	const send = vi.fn().mockRejectedValue({ statusCode: 503 });
	const app = createContactServer({
		store: new ContactStore([]),
		publicMode: true,
		push: { publicKey: "public-key", send },
	});
	servers.push(app);
	await new Promise<void>((resolve) =>
		app.server.listen(0, "127.0.0.1", resolve),
	);
	const address = app.server.address();
	if (!address || typeof address === "string")
		throw new Error("Missing address");
	const origin = `http://127.0.0.1:${address.port}`;
	const post = (path: string, input: unknown, token?: string) =>
		fetch(`${origin}/api${path}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Chama-Protocol": "2",
				...(token ? { Authorization: `Bearer ${token}` } : {}),
			},
			body: JSON.stringify(input),
		});
	const session = app.store.sessionId;
	const invitation = await (
		await post("/push/invitations", { storeId: "esquina", sessionId: session })
	).json();
	const device = await (
		await post("/push/redeem", { token: invitation.token })
	).json();
	expect(
		(await post("/push/subscribe", { subscription: subscription() })).status,
	).toBe(410);
	expect(
		(
			await post(
				"/push/subscribe",
				{ subscription: subscription() },
				device.token,
			)
		).status,
	).toBe(200);
	const created = await post("/contacts", {
		sessionId: session,
		storeId: "esquina",
		data: request,
		operationId: "http-test",
	});
	expect(created.status).toBe(201);
	expect(app.store.list()).toHaveLength(1);
	await post("/contacts", {
		sessionId: session,
		storeId: "esquina",
		data: request,
		operationId: "http-test",
	});
	expect(send).toHaveBeenCalledTimes(1);
	const rejected = await fetch(`${origin}/api/push/invitations`, {
		method: "POST",
		headers: {
			Origin: "https://evil.test",
			"Content-Type": "application/json",
			"X-Chama-Protocol": "2",
		},
		body: JSON.stringify({ sessionId: session, storeId: "esquina" }),
	});
	expect(rejected.status).toBe(403);
});
