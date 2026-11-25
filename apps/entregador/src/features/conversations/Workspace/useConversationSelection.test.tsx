// @vitest-environment jsdom
import type { Contact } from "@chama/domain";
import { act, cleanup, renderHook } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { indexConversations } from "./conversations";
import { useConversationSelection } from "./useConversationSelection";

function contact(id: string, status: Contact["status"] = "pending"): Contact {
	return {
		id,
		reference: id,
		storeId: "esquina",
		store: "Loja de teste",
		courierId: "rafael",
		courier: "Entregador de teste",
		phone: "11900000001",
		contactName: "Marina",
		message: "Retornar contato.",
		status,
		createdAt: "2026-11-25T12:00:00Z",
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

function setup(contacts: Contact[], initialContactId?: string) {
	const scope = createRef<HTMLElement>();
	const hero = createRef<HTMLElement>();
	return renderHook(
		({ rows }) =>
			useConversationSelection({
				contacts: rows,
				...indexConversations(rows),
				initialContactId,
				onSelectionChange: vi.fn(),
				reduced: true,
				scope,
				hero,
			}),
		{ initialProps: { rows: contacts } },
	);
}

beforeEach(() => {
	vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
	cleanup();
	vi.useRealTimers();
	vi.restoreAllMocks();
});

describe("seleção automática de pendências", () => {
	it("abre a primeira pendência que chega na tela vazia", () => {
		const { result, rerender } = setup([]);
		expect(result.current.selected).toBeUndefined();
		rerender({ rows: [contact("novo")] });
		expect(result.current.selected?.id).toBe("novo");
	});

	it("abre a pendência que chega depois de fechar o histórico e permite navegar", () => {
		const history = contact("historico", "closed");
		const { result, rerender } = setup([history], history.id);
		act(() => result.current.closeHistory(false));
		expect(result.current.selected).toBeUndefined();
		rerender({ rows: [history, contact("novo"), contact("outro")] });
		expect(result.current.selected?.id).toBe("novo");
		expect(result.current.selection.current).not.toBeNull();
		act(() => result.current.choose("outro"));
		expect(result.current.selected?.id).toBe("outro");
	});

	it("volta à pendência mais antiga ao fechar o histórico", () => {
		const history = contact("historico", "closed");
		const { result } = setup([history, contact("pendente")], history.id);
		act(() => result.current.closeHistory(false));
		expect(result.current.selected?.id).toBe("pendente");
	});

	it.each([
		"pending",
		"closed",
	] as const)("preserva o contato aberto (%s) quando outro chega", (status) => {
		const current = contact("aberto", status);
		const { result, rerender } = setup([current], current.id);
		rerender({ rows: [contact("novo"), current] });
		expect(result.current.selected?.id).toBe(current.id);
	});

	it("preserva a seleção automática mesmo se uma atualização reordenar os contatos", () => {
		const { result, rerender } = setup([]);
		const current = contact("aberto");
		rerender({ rows: [current] });
		expect(result.current.selected?.id).toBe(current.id);
		rerender({ rows: [contact("novo"), current] });
		expect(result.current.selected?.id).toBe(current.id);
	});

	it("preserva uma confirmação em andamento e avança após o sucesso", () => {
		vi.useFakeTimers();
		const current = contact("confirmando");
		const { result, rerender } = setup([current], current.id);
		act(() => result.current.setBusy(true));
		rerender({ rows: [contact("novo"), current] });
		expect(result.current.selected?.id).toBe(current.id);
		act(() => {
			result.current.complete(current.id);
			result.current.setBusy(false);
		});
		rerender({
			rows: [contact("novo"), { ...current, status: "awaiting_store" }],
		});
		expect(result.current.completedId).toBe(current.id);
		act(() => vi.advanceTimersByTime(80));
		expect(result.current.selected?.id).toBe("novo");
	});
});
