import type {
	Contact,
	ContactService,
	ContactServiceEvent,
	PushService,
	RequestData,
} from "@chama/domain";
import { onlineManager } from "@tanstack/react-query";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { ContactProvider } from "./ContactProvider";
import { useContacts, useCreateContact } from "./hooks";
import { usePushTarget } from "./push-hooks";

it("refreshes an open push target when the shared operation changes", async () => {
	let listener: ((event: ContactServiceEvent) => void) | undefined;
	const service = Object.assign(new TestService([]), {
		subscribe: (callback: (event: ContactServiceEvent) => void) => {
			listener = callback;
			return () => {};
		},
	});
	let expired = false;
	const unused = async (): Promise<never> => {
		throw new Error("Unexpected operation");
	};
	const push: PushService = {
		configuration: unused,
		invitation: unused,
		redeem: unused,
		device: unused,
		subscribe: unused,
		unsubscribe: unused,
		target: async () =>
			expired
				? { valid: false, reason: "expired" }
				: { valid: true, reason: "pending", contactId: "CH-1" },
	};
	const hook = renderHook(() => usePushTarget(push, "old-operation", "CH-1"), {
		wrapper: wrapper(service),
	});
	await waitFor(() => expect(hook.result.current.data?.valid).toBe(true));
	await act(async () => {
		expired = true;
		listener?.({ type: "changed" });
	});
	await waitFor(() => expect(hook.result.current.data?.reason).toBe("expired"));
});

function makeContact(storeId: string, reference: string): Contact {
	return {
		id: `${storeId}-${reference}`,
		storeId,
		courierId: "courier",
		store: storeId,
		courier: "Entregador",
		phone: "11900000001",
		contactName: "Ana",
		reference,
		message: "Combinar acesso.",
		status: "pending",
		createdAt: new Date().toISOString(),
		attendedAt: null,
		events: [],
	};
}
class TestService implements ContactService {
	reads = 0;
	constructor(private contacts: Contact[]) {}
	async list() {
		this.reads += 1;
		return structuredClone(this.contacts);
	}
	async create(storeId: string, data: RequestData) {
		const contact = { ...makeContact(storeId, data.reference), ...data };
		this.contacts.push(contact);
		return structuredClone(contact);
	}
	async confirm(id: string) {
		const contact = this.contacts.find((row) => row.id === id);
		if (!contact) throw new Error("Contato não encontrado");
		return contact;
	}
}
const wrapper = (service: ContactService) =>
	function Runtime({ children }: { children: ReactNode }) {
		return <ContactProvider service={service}>{children}</ContactProvider>;
	};
afterEach(cleanup);
describe("Dados injetados por runtime", () => {
	it("filtra consultas por loja sem depender de fixtures de demonstração", async () => {
		const service = new TestService([
			makeContact("esquina", "1"),
			makeContact("central", "2"),
		]);
		const hook = renderHook(() => useContacts("central"), {
			wrapper: wrapper(service),
		});
		await waitFor(() => expect(hook.result.current.isSuccess).toBe(true));
		expect(hook.result.current.data?.map((row) => row.storeId)).toEqual([
			"central",
		]);
	});
	it("invalida as consultas do próprio runtime sem contaminar outro app", async () => {
		const a = new TestService([]);
		const b = new TestService([]);
		const first = renderHook(
			() => ({ query: useContacts("esquina"), mutation: useCreateContact() }),
			{ wrapper: wrapper(a) },
		);
		const second = renderHook(() => useContacts("esquina"), {
			wrapper: wrapper(b),
		});
		await waitFor(() =>
			expect(
				first.result.current.query.isSuccess && second.result.current.isSuccess,
			).toBe(true),
		);
		await act(async () => {
			await first.result.current.mutation.mutateAsync({
				storeId: "esquina",
				data: {
					reference: "0",
					message: "Combinar acesso.",
					contactName: "Ana",
					phone: "11900000001",
				},
				operationId: "operation",
			});
		});
		await waitFor(() =>
			expect(first.result.current.query.data).toHaveLength(1),
		);
		expect(second.result.current.data).toEqual([]);
		expect(b.reads).toBe(1);
	});
});

it("atualiza uma consulta iniciada antes do aviso e remove a assinatura ao sair", async () => {
	let listener: ((event: ContactServiceEvent) => void) | undefined;
	let stopped = false;
	const service = Object.assign(new TestService([]), {
		subscribe: (callback: (event: ContactServiceEvent) => void) => {
			listener = callback;
			return () => {
				stopped = true;
			};
		},
	});
	let release: (rows: Contact[]) => void = () => {};
	const originalList = service.list.bind(service);
	let first = true;
	service.list = async () => {
		if (first) {
			first = false;
			return new Promise<Contact[]>((resolve) => {
				release = resolve;
			});
		}
		return originalList();
	};
	const hook = renderHook(() => useContacts("esquina"), {
		wrapper: wrapper(service),
	});
	await act(async () => {
		await service.create("esquina", {
			reference: "live",
			contactName: "Ana",
			phone: "11900000001",
			message: "Combinar acesso",
		});
		listener?.({ type: "changed" });
	});
	await waitFor(() =>
		expect(hook.result.current.data?.[0].reference).toBe("live"),
	);
	await act(async () => {
		release([]);
	});
	expect(hook.result.current.data?.[0].reference).toBe("live");
	hook.unmount();
	expect(stopped).toBe(true);
});

it("não enfileira envio offline para executar quando a rede voltar", async () => {
	const service = new TestService([]);
	let calls = 0;
	service.create = async () => {
		calls += 1;
		throw new Error("Sem conexão");
	};
	const hook = renderHook(() => useCreateContact(), {
		wrapper: wrapper(service),
	});
	onlineManager.setOnline(false);
	try {
		await act(async () => {
			await expect(
				hook.result.current.mutateAsync({
					storeId: "esquina",
					data: {
						reference: "1",
						contactName: "Ana",
						phone: "11900000001",
						message: "Combinar acesso",
					},
					operationId: "offline",
				}),
			).rejects.toThrow("Sem conexão");
		});
		expect(calls).toBe(1);
		expect(hook.result.current.isPaused).toBe(false);
	} finally {
		onlineManager.setOnline(true);
	}
	expect(calls).toBe(1);
});

it("groups a synchronous SSE burst into one refresh and discards the previous operation before replacement", async () => {
	let listener: ((event: ContactServiceEvent) => void) | undefined;
	const service = Object.assign(
		new TestService([makeContact("esquina", "old")]),
		{
			subscribe(callback: (event: ContactServiceEvent) => void) {
				listener = callback;
				return () => {};
			},
		},
	);
	const hook = renderHook(() => useContacts(), { wrapper: wrapper(service) });
	await waitFor(() => expect(hook.result.current.isSuccess).toBe(true));
	await act(async () => {
		for (let i = 0; i < 10; i++) listener?.({ type: "changed" });
	});
	await waitFor(() => expect(service.reads).toBe(2));
	let release: ((rows: Contact[]) => void) | undefined;
	service.list = () =>
		new Promise<Contact[]>((resolve) => {
			release = resolve;
		});
	await act(async () => {
		listener?.({ type: "changed", operationChanged: true });
	});
	await waitFor(() => expect(hook.result.current.data).toBeUndefined());
	await act(async () => {
		release?.([makeContact("esquina", "new")]);
	});
	await waitFor(() =>
		expect(hook.result.current.data?.[0].reference).toBe("new"),
	);
});
