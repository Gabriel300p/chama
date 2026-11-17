import { readFileSync, renameSync } from "node:fs";
import { migrateContact } from "@chama/domain";
import { ContactStore } from "@chama/mock";
import { handoffSchema, settingsResultSchema } from "@chama/transport/protocol";

/** Optional, one-time handoff during a deploy; not durable application storage. */
export function startupSnapshot(path: string | undefined, maxContacts = 500) {
	if (!path) return;
	let raw: unknown;
	try {
		raw = JSON.parse(readFileSync(path, "utf8"));
	} catch (error) {
		if (
			error &&
			typeof error === "object" &&
			"code" in error &&
			error.code === "ENOENT"
		)
			return;
		throw error;
	}
	const contacts = handoffSchema.parse(raw);
	const { settings } = settingsResultSchema
		.omit({ protocolVersion: true })
		.parse(raw);
	const store = new ContactStore(contacts.contacts, maxContacts);
	// snapshotSchema has validated UUID syntax before restoring the generated-ID type.
	store.sessionId = contacts.sessionId as ReturnType<typeof crypto.randomUUID>;
	store.revision = contacts.revision;
	store.restoreOperations(
		contacts.operations.map(([id, entry]) => [
			id,
			{ ...entry, contact: migrateContact(entry.contact, contacts.sessionId) },
		]),
		contacts.receipts.map(([id, entry]) => [
			id,
			{
				...entry,
				receipt: {
					...entry.receipt,
					contact: migrateContact(entry.receipt.contact, contacts.sessionId),
				},
			},
		]),
	);
	store.settings.setAttentionMinutes(settings.attentionMinutes);
	for (const item of settings.stores) {
		store.settings.setAvailability(
			item.paused
				? { storeId: item.storeId, paused: true, reason: item.reason ?? "" }
				: { storeId: item.storeId, paused: false },
		);
	}
	return {
		store,
		consumed: () => renameSync(path, `${path}.applied-${Date.now()}`),
	};
}
