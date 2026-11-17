import type {
	AdminOperationService,
	AdminOperationSettings,
	Contact,
	ContactService,
	ResetMode,
} from "@chama/domain";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { AdminOperationProvider } from "./AdminOperationProvider";
import { useAdminOperationSettings } from "./admin-operation-hooks";
import { ContactProvider } from "./ContactProvider";
import { useContacts } from "./hooks";
import { useResetPlatform } from "./useResetPlatform";

function runtime(lostResponse = false) {
	const contact: Contact = {
		id: "old",
		reference: "old",
		storeId: "store",
		courierId: "courier",
		store: "Loja",
		courier: "Entregador",
		contactName: "Ana",
		phone: "11900000001",
		message: "Pode retornar?",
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
	let contacts = [contact];
	let settings: AdminOperationSettings = {
		attentionMinutes: 30,
		stores: [{ storeId: "store", paused: true, reason: "Pausa" }],
	};
	const calls: ResetMode[] = [];
	const service: ContactService = {
		list: async () => structuredClone(contacts),
		create: async () => {
			throw new Error("Não usado");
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
		confirmReturn: async () => {
			throw new Error("Não usado");
		},
		reset: async (mode) => {
			calls.push(mode);
			contacts =
				mode === "empty"
					? []
					: [{ ...contact, id: "example", reference: "example" }];
			settings = {
				attentionMinutes: 15,
				stores: [{ storeId: "store", paused: false, reason: null }],
			};
			if (lostResponse) throw new Error("Resposta perdida");
		},
	};
	const operation: AdminOperationService = {
		read: async () => structuredClone(settings),
		setAttentionMinutes: async () => {
			throw new Error("Não usado");
		},
		setAvailability: async () => {
			throw new Error("Não usado");
		},
	};
	function Wrapper({ children }: { children: ReactNode }) {
		return (
			<ContactProvider service={service}>
				<AdminOperationProvider service={operation}>
					{children}
				</AdminOperationProvider>
			</ContactProvider>
		);
	}
	const hook = () =>
		renderHook(
			() => ({
				contacts: useContacts(),
				settings: useAdminOperationSettings(),
				reset: useResetPlatform(),
			}),
			{ wrapper: Wrapper },
		);
	return { service, calls, hook };
}
afterEach(cleanup);
describe("reinício da plataforma", () => {
	it.each([
		"empty",
		"examples",
	] as const)("atualiza contatos e configurações após %s", async (mode) => {
		const test = runtime();
		const view = test.hook();
		await waitFor(() =>
			expect(view.result.current.settings.data?.attentionMinutes).toBe(30),
		);
		await act(async () => {
			await view.result.current.reset.mutateAsync(mode);
		});
		await waitFor(() =>
			expect(view.result.current.settings.data?.attentionMinutes).toBe(15),
		);
		expect(view.result.current.settings.data?.stores[0].paused).toBe(false);
		expect(view.result.current.contacts.data?.map((row) => row.id)).toEqual(
			mode === "empty" ? [] : ["example"],
		);
		expect(test.calls).toEqual([mode]);
	});
	it("confere o estado real após resposta perdida e não repete a mutação", async () => {
		const test = runtime(true);
		const view = test.hook();
		await waitFor(() =>
			expect(view.result.current.settings.data?.attentionMinutes).toBe(30),
		);
		await act(async () => {
			await expect(
				view.result.current.reset.mutateAsync("empty"),
			).rejects.toThrow("Resposta perdida");
		});
		await waitFor(() => expect(view.result.current.contacts.data).toEqual([]));
		expect(view.result.current.settings.data?.attentionMinutes).toBe(15);
		expect(view.result.current.reset.isError).toBe(true);
		expect(test.calls).toEqual(["empty"]);
	});
	it("identifica runtimes sem capacidade de reinício", () => {
		const test = runtime();
		delete test.service.reset;
		const view = test.hook();
		expect(view.result.current.reset.supported).toBe(false);
	});
});
