// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ContactDetail } from "./ContactDetail";
import type { DetailContact } from "./types";

const contact: DetailContact = {
	id: "detail-test",
	reference: "1040",
	message: "Pode retornar pela entrada lateral?",
	store: "Loja de teste",
	courier: "Entregador de teste",
	phone: "11900000001",
	contactName: "Marina",
	status: "closed",
	createdAt: "2026-11-25T12:00:00Z",
	courierConfirmedAt: "2026-11-25T12:04:00Z",
	closedAt: "2026-11-25T12:06:00Z",
	events: [],
};
afterEach(cleanup);

it("preserva as datas de registros antigos sem eventos e os dados de operação", () => {
	render(
		<ContactDetail
			contact={contact}
			close={() => {}}
			internalPhone="11900000011"
			waitingMinutes={4}
			storeLink={<a href="/lojas">Loja de teste</a>}
			courierLink={<a href="/entregadores">Entregador de teste</a>}
			status={<span>Loja não confirmou</span>}
		/>,
	);
	const dialog = screen.getByRole("dialog");
	expect(within(dialog).getByRole("heading", { name: "Pedido 1040" })).toBe(
		document.activeElement,
	);
	expect(within(dialog).getAllByRole("listitem")).toHaveLength(3);
	expect(within(dialog).getByText("Loja não confirmou")).toBeTruthy();
	expect(within(dialog).getByText("4 min")).toBeTruthy();
	expect(within(dialog).getByText("(11) 90000-0011")).toBeTruthy();
	expect(
		within(dialog)
			.getByRole("link", { name: contact.store })
			.getAttribute("href"),
	).toBe("/lojas");
	expect(
		within(dialog)
			.getByRole("link", { name: contact.courier })
			.getAttribute("href"),
	).toBe("/entregadores");
});

it("mantém comentários e a ordem do histórico sem duplicar datas já registradas", () => {
	render(
		<ContactDetail
			contact={{
				...contact,
				events: [
					{
						id: "final",
						kind: "store_finalized",
						at: contact.closedAt ?? "",
						actor: contact.store,
						comment: "Entrada lateral combinada.",
					},
					{
						id: "created",
						kind: "created",
						at: contact.createdAt ?? "",
						actor: contact.store,
					},
					{
						id: "push",
						kind: "notified",
						at: contact.createdAt ?? "",
						actor: "Serviço",
					},
					{
						id: "return",
						kind: "courier_confirmed",
						at: contact.courierConfirmedAt ?? "",
						actor: contact.courier,
					},
				],
			}}
			close={() => {}}
		/>,
	);
	const rows = screen.getAllByRole("listitem");
	expect(rows).toHaveLength(3);
	expect(rows[0].textContent).toContain("Solicitação registrada");
	expect(rows[1].textContent).toContain("Retorno informado pelo entregador");
	expect(rows[2].textContent).toContain("Entrada lateral combinada.");
});

it("mostra o prazo da Loja sem apresentar a espera pela decisão como tempo de retorno", () => {
	render(
		<ContactDetail
			contact={{
				...contact,
				status: "awaiting_store",
				closedAt: null,
				storeReviewDeadlineAt: "2026-11-26T12:04:00Z",
			}}
			close={() => {}}
			waitingMinutes={4}
		/>,
	);
	expect(screen.getByText("Tempo até o retorno")).toBeTruthy();
	expect(screen.getByText(/Encerramento automático em/)).toBeTruthy();
	expect(screen.queryByText("Tempo aguardando")).toBeNull();
});
