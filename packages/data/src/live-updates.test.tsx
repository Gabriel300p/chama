import type {
	Contact,
	ContactService,
	ContactServiceEvent,
} from "@chama/domain";
import { focusManager } from "@tanstack/react-query";
import { act, cleanup, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ContactProvider } from "./ContactProvider";
import { useContacts } from "./hooks";

const contact: Contact = {
	id: "live-contact",
	storeId: "esquina",
	courierId: "rafael",
	store: "Z Deli",
	courier: "Gabriel",
	reference: "LIVE-1045",
	message: "Combinar o acesso.",
	contactName: "Ana",
	phone: "11900000001",
	status: "pending",
	createdAt: "2026-11-17T12:00:00Z",
	attendedAt: null,
	closureKind: null,
	courierConfirmedAt: null,
	storeReviewDeadlineAt: null,
	version: 0,
	closedAt: null,
	operationSessionId: "00000000-0000-4000-8000-000000000001",
	events: [],
};

function setup(initial: Contact[] = []) {
	vi.useFakeTimers();
	let rows = initial;
	let unavailable = false;
	let listener: ((event: ContactServiceEvent) => void) | undefined;
	const list = vi.fn(async () => {
		if (unavailable) throw new Error("Leitura temporariamente indisponível");
		return structuredClone(rows);
	});
	const service: ContactService = {
		list,
		subscribe(callback) {
			listener = callback;
			callback({ type: "connection", status: "connected" });
			return () => {
				listener = undefined;
			};
		},
		create: async () => contact,
		confirmReturn: async () => {
			throw new Error("Unused");
		},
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
	const hook = renderHook(() => useContacts(), {
		wrapper: ({ children }: { children: ReactNode }) => (
			<ContactProvider service={service}>{children}</ContactProvider>
		),
	});
	return {
		hook,
		list,
		update(next: Contact[]) {
			rows = next;
		},
		fail(value: boolean) {
			unavailable = value;
		},
		notify() {
			listener?.({ type: "changed", resources: ["contacts"] });
		},
	};
}

const advance = async (ms: number) => {
	await act(async () => {
		await vi.advanceTimersByTimeAsync(ms);
	});
};

afterEach(() => {
	cleanup();
	focusManager.setFocused(undefined);
	vi.useRealTimers();
});

it("recupera uma nova solicitação mesmo quando o aviso SSE não chega", async () => {
	const runtime = setup();
	await advance(5);
	expect(runtime.hook.result.current.data).toEqual([]);
	runtime.update([contact]);
	await advance(15000);
	expect(runtime.hook.result.current.data?.[0]?.reference).toBe("LIVE-1045");
});

it("recupera a mudança de status depois que a leitura disparada pelo SSE falha", async () => {
	const runtime = setup([contact]);
	await advance(5);
	runtime.fail(true);
	await act(async () => runtime.notify());
	await advance(5);
	expect(runtime.hook.result.current.isError).toBe(true);
	runtime.update([{ ...contact, status: "closed" }]);
	runtime.fail(false);
	await advance(15000);
	expect(runtime.hook.result.current.isError).toBe(false);
	expect(runtime.hook.result.current.data?.[0].status).toBe("closed");
});

it("confere o status ao voltar à aba mesmo com cache de menos de 30 segundos", async () => {
	const runtime = setup([contact]);
	await advance(5);
	act(() => focusManager.setFocused(false));
	runtime.update([{ ...contact, status: "closed" }]);
	act(() => focusManager.setFocused(true));
	await advance(5);
	expect(runtime.hook.result.current.data?.[0].status).toBe("closed");
	expect(runtime.list).toHaveBeenCalledTimes(2);
});

it("suspende as consultas periódicas enquanto a aba está oculta", async () => {
	const runtime = setup([contact]);
	await advance(5);
	act(() => focusManager.setFocused(false));
	runtime.update([{ ...contact, status: "closed" }]);
	await advance(45000);
	expect(runtime.list).toHaveBeenCalledTimes(1);
	expect(runtime.hook.result.current.data?.[0].status).toBe("pending");
	act(() => focusManager.setFocused(true));
	await advance(5);
	expect(runtime.hook.result.current.data?.[0].status).toBe("closed");
});
