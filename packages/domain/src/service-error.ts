class ContactServiceError extends Error {
	constructor(
		message: string,
		readonly existingId?: string,
	) {
		super(message);
		this.name = "ContactServiceError";
	}
}
export { ContactServiceError };
