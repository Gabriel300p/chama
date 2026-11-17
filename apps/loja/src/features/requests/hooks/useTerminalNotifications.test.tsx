// @vitest-environment jsdom
import type { Contact } from "@chama/domain";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useTerminalNotifications } from "./useTerminalNotifications";

const state = vi.hoisted(() => ({ generation: 0, showToast: vi.fn() }));
vi.mock("@chama/data", () => ({
	useContactRuntime: () => ({ id: "test", generation: state.generation }),
}));
vi.mock("@chama/ui/toast", () => ({
	useToast: () => ({ showToast: state.showToast }),
}));
const contact: Contact = {
	id: "contact",
	reference: "B11",
	storeId: "esquina",
	store: "Z Deli",
	courierId: "rafael",
	courier: "Gabriel",
	phone: "11900000001",
	contactName: "Ana",
	message: "Combinar acesso.",
	status: "pending",
	createdAt: "2026-11-17T12:00:00Z",
	attendedAt: null,
	closureKind: null,
	courierConfirmedAt: null,
	storeReviewDeadlineAt: null,
	closedAt: null,
	version: 0,
	operationSessionId: "00000000-0000-4000-8000-000000000001",
	events: [],
};
afterEach(() => {
	cleanup();
	state.showToast.mockReset();
	state.generation = 0;
});
it("não anuncia histórico inicial, anuncia um encerramento uma vez e abre seu detalhe", () => {
	const open = vi.fn();
	const hook = renderHook(
		({ rows }) => useTerminalNotifications(rows, "esquina", open),
		{ initialProps: { rows: [contact] } },
	);
	const closed: Contact = {
		...contact,
		status: "closed",
		closureKind: "store_dismissed",
		version: 1,
		events: [
			{
				id: "dismissal",
				kind: "auto_closed",
				outcome: "no_longer_needed",
				actor: "Gabriel",
				at: "2026-11-17T12:01:00Z",
				comment: "A Loja informou",
			},
		],
	};
	hook.rerender({ rows: [closed] });
	expect(state.showToast).toHaveBeenCalledTimes(1);
	act(() => state.showToast.mock.calls[0][0].action.onClick());
	expect(open).toHaveBeenCalledWith(contact.id);
	hook.rerender({ rows: [structuredClone(closed)] });
	expect(state.showToast).toHaveBeenCalledTimes(1);
	state.generation += 1;
	hook.rerender({
		rows: [{ ...closed, events: [{ ...closed.events[0], id: "restored" }] }],
	});
	expect(state.showToast).toHaveBeenCalledTimes(1);
});
it("carrega contatos encerrados sem toast e reconhece encerramento após uma lista vazia", () => {
	const open = vi.fn();
	const closed: Contact = {
		...contact,
		status: "closed",
		events: [
			{
				id: "attended",
				kind: "courier_confirmed",
				actor: "Gabriel",
				at: "2026-11-17T12:01:00Z",
			},
		],
	};
	const first = renderHook(() =>
		useTerminalNotifications([closed], "esquina", open),
	);
	expect(state.showToast).not.toHaveBeenCalled();
	first.unmount();
	const hook = renderHook(
		({ rows }) => useTerminalNotifications(rows, "esquina", open),
		{ initialProps: { rows: [] as Contact[] } },
	);
	hook.rerender({ rows: [closed] });
	expect(state.showToast).toHaveBeenCalledTimes(1);
});
