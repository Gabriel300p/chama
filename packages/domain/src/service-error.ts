type ContactErrorCode =
	| "unknown"
	| "validation"
	| "duplicate"
	| "operation_conflict"
	| "not_found"
	| "session_changed"
	| "unavailable"
	| "capacity"
	| "session_expired"
	| "paused"
	| "stale_contact"
	| "reopen_expired";
class ContactServiceError extends Error {
	constructor(
		message: string,
		readonly existingId?: string,
		readonly code: ContactErrorCode = "unknown",
	) {
		super(message);
		this.name = "ContactServiceError";
	}
}
export { ContactServiceError };
export type { ContactErrorCode };
