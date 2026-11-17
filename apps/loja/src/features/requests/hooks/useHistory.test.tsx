// @vitest-environment jsdom
import { type Contact, Participants } from "@chama/domain";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useHistory } from "./useHistory";
import { useRequesterController } from "./useRequesterController";

const route = vi.hoisted(() => ({
	search: {} as Record<string, unknown>,
	navigate: vi.fn(),
	contacts: [] as Contact[],
}));
vi.mock("@tanstack/react-router", () => ({
	useSearch: () => route.search,
	useNavigate: () => route.navigate,
}));
vi.mock("@chama/data", () => ({
	useContacts: () => ({ data: route.contacts }),
	useContactRuntime: () => ({ id: "test", generation: 0 }),
}));
vi.mock("@chama/ui/toast", () => ({
	useToast: () => ({ showToast: vi.fn() }),
}));
function contact(index: number, createdAt = "2026-11-16T02:00:00Z"): Contact {
	return {
		...Participants[0],
		id: String(index),
		storeId: Participants[0].id,
		reference: String(index),
		message: "Combinar o acesso.",
		phone: "11900000001",
		contactName: "Marina",
		status: "pending",
		createdAt,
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
afterEach(() => {
	cleanup();
	route.search = {};
	route.navigate.mockReset();
	vi.useRealTimers();
});
it("pagina o mesmo resultado sem refiltrar ou reordenar e invalida quando o filtro muda", () => {
	const contacts = Array.from({ length: 31 }, (_, index) => contact(index + 1));
	route.search = { sort: "reference", direction: "asc" };
	const hook = renderHook(() => useHistory(contacts));
	const rows = hook.result.current.rows;
	route.search = { ...route.search, page: 2 };
	hook.rerender();
	expect(hook.result.current.rows).toBe(rows);
	expect(hook.result.current.visible.map((row) => row.reference)).toEqual(
		Array.from({ length: 10 }, (_, index) => String(index + 11)),
	);
	route.search = { ...route.search, search: "31" };
	hook.rerender();
	expect(hook.result.current.rows.map((row) => row.reference)).toEqual(["31"]);
	expect(hook.result.current.page).toBe(1);
});
it("atualiza Hoje na virada de São Paulo sem depender de outra resposta da API", () => {
	vi.useFakeTimers();
	vi.setSystemTime(new Date("2026-11-16T02:59:30Z"));
	route.search = { period: "today" };
	const contacts = [contact(1)];
	const hook = renderHook(() => useHistory(contacts));
	expect(hook.result.current.rows).toHaveLength(1);
	act(() => vi.advanceTimersByTime(60000));
	expect(hook.result.current.rows).toHaveLength(0);
});
it("não reabre seleção ou detalhe antigos quando dados removidos são restaurados", () => {
	route.contacts = [contact(1)];
	const hook = renderHook(() => useRequesterController());
	act(() => hook.result.current.open("1"));
	expect(hook.result.current.detail).toBe("1");
	route.contacts = [];
	hook.rerender();
	expect(hook.result.current.detail).toBeNull();
	expect(hook.result.current.selected).toBeUndefined();
	route.contacts = [contact(1)];
	hook.rerender();
	expect(hook.result.current.detail).toBeNull();
	expect(hook.result.current.selected).toBeUndefined();
});
