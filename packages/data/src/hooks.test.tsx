import type {
	Contact,
	ContactService,
	ContactServiceEvent,
	RequestData,
} from "@chama/domain";
import { onlineManager } from "@tanstack/react-query";
import {
	act,
	cleanup,
	render,
	renderHook,
	waitFor,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { ContactProvider } from "./ContactProvider";
import { useConfirmReturn, useContacts, useCreateContact } from "./hooks";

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
		closureKind: null,
		courierConfirmedAt: null,
		storeReviewDeadlineAt: null,
		version: 0,
		closedAt: null,
		operationSessionId: "00000000-0000-4000-8000-000000000001",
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
	async confirmReturn(): Promise<never> {
		throw new Error("Unused");
	}
	async finalize(): Promise<never> {
		throw new Error("Unused");
	}
	async dismiss(): Promise<never> {
		throw new Error("Unused");
	}
	async reopen(): Promise<never> {
		throw new Error("Unused");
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

it("mantém o contato aceito no cache se a leitura seguinte falhar, sem contaminar outra loja", async () => {
	const service = new TestService([
		makeContact("esquina", "old"),
		makeContact("central", "other"),
	]);
	const hook = renderHook(
		() => ({
			own: useContacts("esquina"),
			other: useContacts("central"),
			all: useContacts(),
			create: useCreateContact(),
		}),
		{ wrapper: wrapper(service) },
	);
	await waitFor(() =>
		expect(
			hook.result.current.own.isSuccess &&
				hook.result.current.other.isSuccess &&
				hook.result.current.all.isSuccess,
		).toBe(true),
	);
	service.list = async () => {
		throw new Error("Falha ao atualizar a lista");
	};
	await act(async () => {
		await hook.result.current.create.mutateAsync({
			storeId: "esquina",
			data: {
				reference: "new",
				message: "Combinar acesso.",
				contactName: "Ana",
				phone: "11900000001",
			},
			operationId: "receipt",
		});
	});
	await waitFor(() => expect(hook.result.current.own.isError).toBe(true));
	expect(hook.result.current.own.data?.map((row) => row.reference)).toEqual([
		"new",
		"old",
	]);
	expect(hook.result.current.other.data?.map((row) => row.reference)).toEqual([
		"other",
	]);
	expect(hook.result.current.all.data?.map((row) => row.reference)).toContain(
		"new",
	);
});

it("reutiliza cache fresco ao trocar a tela e continua aplicando avisos SSE", async () => {
	let listener: ((event: ContactServiceEvent) => void) | undefined;
	const service = Object.assign(new TestService([]), {
		subscribe(callback: (event: ContactServiceEvent) => void) {
			listener = callback;
			return () => {};
		},
	});
	function Probe() {
		const query = useContacts();
		return <output>{query.isSuccess ? "pronto" : "carregando"}</output>;
	}
	const view = render(
		<ContactProvider service={service}>
			<Probe key="dashboard" />
		</ContactProvider>,
	);
	await waitFor(() => expect(view.getByText("pronto")).toBeDefined());
	expect(service.reads).toBe(1);
	view.rerender(
		<ContactProvider service={service}>
			<Probe key="contacts" />
		</ContactProvider>,
	);
	await waitFor(() => expect(view.getByText("pronto")).toBeDefined());
	expect(service.reads).toBe(1);
	await act(async () => {
		listener?.({ type: "changed", resources: ["settings"] });
	});
	expect(service.reads).toBe(1);
	await act(async () => {
		listener?.({ type: "changed", resources: ["contacts"] });
	});
	await waitFor(() => expect(service.reads).toBe(2));
});
it("repassa o cancelamento quando a consulta perde seu último observador", async () => {
	let signal: AbortSignal | undefined;
	const service = new TestService([]);
	service.list = async (received?: AbortSignal) => {
		signal = received;
		return new Promise<Contact[]>((_resolve, reject) =>
			received?.addEventListener("abort", () => reject(received.reason)),
		);
	};
	const hook = renderHook(() => useContacts(), { wrapper: wrapper(service) });
	await waitFor(() => expect(signal).toBeDefined());
	hook.unmount();
	expect(signal?.aborted).toBe(true);
});

it("conserva o recibo aceito quando a leitura seguinte falha", async () => {
	const initial = makeContact("esquina", "receipt");
	const closed: Contact = {
		...initial,
		status: "closed",
		version: 1,
		closedAt: initial.createdAt,
		attendedAt: initial.createdAt,
	};
	let fail = false;
	const service: ContactService = {
		list: async () => {
			if (fail) throw new Error("Leitura indisponível");
			return [initial];
		},
		create: async () => initial,
		confirmReturn: async () => ({
			contact: closed,
			eventId: "event",
			operationId: "return",
		}),
		finalize: async () => {
			throw new Error("Unused");
		},
		dismiss: async () => {
			throw new Error("Unused");
		},
		reopen: async () => {
			throw new Error("Unused");
		},
	};
	const hook = renderHook(
		() => ({ query: useContacts(), mutation: useConfirmReturn() }),
		{ wrapper: wrapper(service) },
	);
	await waitFor(() => expect(hook.result.current.query.isSuccess).toBe(true));
	fail = true;
	await act(async () => {
		await hook.result.current.mutation.mutateAsync({
			id: initial.id,
			data: {
				sessionId: initial.operationSessionId,
				expectedVersion: 0,
				operationId: "return",
				courierId: initial.courierId,
			},
		});
	});
	await waitFor(() => expect(hook.result.current.query.isError).toBe(true));
	expect(hook.result.current.query.data?.[0]).toEqual(closed);
});
