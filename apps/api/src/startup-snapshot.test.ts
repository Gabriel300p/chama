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
	const contacts = old.contacts.map(
		({
			version: _version,
			closedAt: _closedAt,
			operationSessionId: _session,
			...contact
		}) => ({
			...contact,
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
it("conserva os recibos de criação, retorno e reabertura em um handoff v2", () => {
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
		outcome: "contact_made" as const,
		comment: "",
	};
	const receipt = original.recordReturn(contact.id, input);
	writeFileSync(path, JSON.stringify(original.handoffSnapshot()));
	const restored = startupSnapshot(path)?.store;
	expect(restored?.recordReturn(contact.id, input)).toEqual(receipt);
	expect(restored?.create("esquina", data, "create")).toEqual(receipt.contact);
	expect(restored?.revision).toBe(2);
});
