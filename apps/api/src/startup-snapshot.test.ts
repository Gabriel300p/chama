import {
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ContactStore } from "@chama/mock";
import { afterEach, expect, it } from "vitest";
import { startupSnapshot } from "./startup-snapshot";

const paths: string[] = [];
function fixture() {
	const dir = mkdtempSync(join(tmpdir(), "chama-handoff-"));
	paths.push(dir);
	return { dir, path: join(dir, "startup.json") };
}
afterEach(() => {
	for (const path of paths.splice(0))
		rmSync(path, { recursive: true, force: true });
});
it("keeps contacts, operation identity, revision and settings until the new listener consumes the handoff", () => {
	const { dir, path } = fixture();
	const original = new ContactStore();
	original.revision = 7;
	original.settings.setAttentionMinutes(23);
	original.settings.setAvailability({
		storeId: "esquina",
		paused: true,
		reason: "Intervalo",
	});
	writeFileSync(
		path,
		JSON.stringify({
			...original.snapshot(),
			settings: original.settings.read(),
		}),
		{ mode: 0o600 },
	);
	const restored = startupSnapshot(path);
	expect(restored?.store.snapshot()).toEqual(original.snapshot());
	expect(restored?.store.settings.read()).toEqual(original.settings.read());
	expect(readFileSync(path, "utf8")).toContain(original.sessionId);
	restored?.consumed();
	expect(readdirSync(dir)[0]).toMatch(/^startup.json.applied-/);
	expect(startupSnapshot(path)).toBeUndefined();
});
it("does not silently replace a malformed handoff with demo data", () => {
	const { path } = fixture();
	writeFileSync(path, '{"sessionId":"invalid"}');
	expect(() => startupSnapshot(path)).toThrow();
	expect(readFileSync(path, "utf8")).toContain("invalid");
});
it("keeps the usual in-memory startup when no handoff is configured", () => {
	expect(startupSnapshot(undefined)).toBeUndefined();
});
it("migra um snapshot legado sem perder IDs, horários, configurações ou confirmações", () => {
	const { path } = fixture();
	const original = new ContactStore();
	const old = original.handoffSnapshot();
	const contacts = old.contacts
		.filter((contact) => contact.closureKind === "legacy_attended")
		.map(
			({
				version: _version,
				closedAt: _closedAt,
				operationSessionId: _session,
				closureKind: _closureKind,
				courierConfirmedAt: _courierConfirmedAt,
				storeReviewDeadlineAt: _storeReviewDeadlineAt,
				...contact
			}) => ({
				...contact,
				status: "attended",
				events: contact.events.map(({ id: _id, ...event }) => event),
			}),
		);
	writeFileSync(
		path,
		JSON.stringify({
			sessionId: old.sessionId,
			revision: 11,
			contacts,
			settings: old.settings,
		}),
	);
	const migrated = startupSnapshot(path)?.store;
	expect(migrated?.list()[0]).toMatchObject({
		id: contacts[0].id,
		createdAt: contacts[0].createdAt,
		attendedAt: contacts[0].attendedAt,
		closedAt: contacts[0].attendedAt,
		version: 0,
		operationSessionId: old.sessionId,
	});
	expect(migrated?.list()[0].events[2]).toMatchObject({
		kind: "confirmed",
		at: contacts[0].attendedAt,
	});
	expect(migrated?.list()[0].events[2].id).toBe(`${contacts[0].id}:legacy:2`);
	expect(migrated?.settings.read()).toEqual(old.settings);
	expect(migrated?.revision).toBe(11);
});
it("conserva os recibos de criação, retorno e reabertura em um handoff v3", () => {
	const { path } = fixture();
	const original = new ContactStore([]);
	const data = {
		reference: "B11",
		phone: "11900000001",
		contactName: "Ana",
		message: "Combinar o acesso.",
	};
	const contact = original.create("esquina", data, "create");
	const input = {
		courierId: contact.courierId,
		expectedVersion: 0,
		operationId: "return",
		sessionId: original.sessionId,
	};
	const receipt = original.confirmReturn(contact.id, input);
	writeFileSync(path, JSON.stringify(original.handoffSnapshot()));
	const restored = startupSnapshot(path)?.store;
	expect(restored?.confirmReturn(contact.id, input)).toEqual(receipt);
	expect(restored?.create("esquina", data, "create")).toEqual(receipt.contact);
	expect(restored?.revision).toBe(2);
});

it("migra handoff v2 vivo sem inventar aceite, apagar eventos ou perder recibos", () => {
	const { path } = fixture();
	const original = new ContactStore([]);
	const contact = original.create(
		"esquina",
		{
			reference: "LEGADO",
			phone: "11900000001",
			contactName: "Ana",
			message: "Combinar acesso.",
		},
		"legacy-create",
	);
	const terminalAt = "2026-11-17T12:01:00.000Z";
	const legacy = {
		...contact,
		status: "attended",
		attendedAt: terminalAt,
		closedAt: terminalAt,
		version: 4,
		closureKind: undefined,
		courierConfirmedAt: undefined,
		storeReviewDeadlineAt: undefined,
		events: [
			...contact.events,
			{
				id: "old-return",
				kind: "return_recorded",
				outcome: "contact_made",
				operationId: "legacy-return",
				actor: contact.courier,
				at: terminalAt,
				comment: "Conversa anterior",
			},
		],
	};
	const snapshot = {
		...original.handoffSnapshot(),
		protocolVersion: 2,
		revision: 9,
		contacts: [legacy],
		receipts: [
			[
				"legacy-return",
				{
					signature: "old-signature",
					receipt: {
						contact: legacy,
						eventId: "old-return",
						operationId: "legacy-return",
					},
				},
			],
		],
	};
	writeFileSync(path, JSON.stringify(snapshot));
	const restored = startupSnapshot(path)?.store;
	expect(restored?.list()[0]).toMatchObject({
		id: contact.id,
		createdAt: contact.createdAt,
		attendedAt: terminalAt,
		courierConfirmedAt: terminalAt,
		closedAt: terminalAt,
		closureKind: "legacy_attended",
		status: "closed",
		version: 4,
		storeReviewDeadlineAt: null,
	});
	expect(restored?.list()[0].events).toEqual(legacy.events);
	expect(restored?.handoffSnapshot().receipts[0]).toMatchObject([
		"legacy-return",
		{
			signature: "old-signature",
			receipt: {
				eventId: "old-return",
				contact: { closureKind: "legacy_attended" },
			},
		},
	]);
	expect(
		restored?.create(
			"esquina",
			{
				reference: "LEGADO",
				phone: "11900000001",
				contactName: "Ana",
				message: "Combinar acesso.",
			},
			"legacy-create",
		).id,
	).toBe(contact.id);
	expect(restored?.revision).toBe(9);
});
