import axios from "axios";
import type {
	AttendanceInput,
	ContactSnapshot,
	CreateInput,
	Envelope,
	Fault,
	PrototypeContact,
	Role,
	Scenario,
} from "../domain/contracts";
import { API_PREFIX } from "../domain/contracts";

class PrototypeService {
	private readonly http = axios.create({
		baseURL: API_PREFIX,
		timeout: 6000,
		validateStatus: () => true,
	});
	async scenario() {
		return (await this.http.get<Envelope<Scenario>>("/scenario")).data;
	}
	async contacts(role: Role, participant: string) {
		return (
			await this.http.get<Envelope<ContactSnapshot>>("/contacts", {
				params: { role, participant },
			})
		).data;
	}
	async create(input: CreateInput) {
		return (
			await this.http.post<Envelope<PrototypeContact>>("/contacts", input)
		).data;
	}
	async attend(id: string, input: AttendanceInput) {
		return (
			await this.http.post<Envelope<PrototypeContact>>(
				`/contacts/${encodeURIComponent(id)}/attendance`,
				input,
			)
		).data;
	}
	async control(input: { action: string; storeId?: string; fault?: Fault }) {
		return (await this.http.post<Envelope<Scenario>>("/control", input)).data;
	}
}
class PrototypeError extends Error {
	constructor(
		message: string,
		readonly code?: string,
		readonly existingId?: string,
	) {
		super(message);
	}
}
function unwrap<T>(response: Envelope<T>): T {
	if (!response.success || response.data === undefined)
		throw new PrototypeError(
			response.message ?? "Não foi possível concluir. Tente novamente.",
			response.code,
			response.existingId,
		);
	return response.data;
}
function makePrototypeService() {
	return new PrototypeService();
}
function errorMessage(error: Error | null) {
	if (error instanceof PrototypeError) return error.message;
	return "Não foi possível conectar. Seus dados foram mantidos; tente novamente.";
}
export { errorMessage, makePrototypeService, PrototypeError, unwrap };
