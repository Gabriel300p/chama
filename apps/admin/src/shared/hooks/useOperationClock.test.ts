// @vitest-environment jsdom
import { ContactProvider, useContacts } from "@chama/data";
import type { Contact, ContactService } from "@chama/domain";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { selectDashboard } from "../../features/dashboard/index";
import { useOperationClock } from "./useOperationClock";

const serverNow = Date.parse("2026-11-17T13:13:41Z");
const contact: Contact = {
	id: "server-contact",
	storeId: "esquina",
	courierId: "rafael",
	store: "Z Deli",
	courier: "Gabriel",
	reference: "1238",
	message: "Combinar o acesso.",
	contactName: "Ana",
	phone: "11900000001",
	status: "pending",
	createdAt: "2026-11-17T13:13:40.381Z",
	attendedAt: null,
	closureKind: null,
	courierConfirmedAt: null,
	storeReviewDeadlineAt: null,
	closedAt: null,
	version: 0,
	operationSessionId: "00000000-0000-4000-8000-000000000001",
	events: [
		{
			id: "created-1",
			kind: "created",
			at: "2026-11-17T13:13:40.381Z",
			actor: "Z Deli",
		},
	],
};

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

it.each([
	"2026-11-17T13:11:40Z",
	"2026-11-18T13:13:40Z",
])("mantém o pedido em Hoje com relógio local %s, inclusive após remontar", async (localTime) => {
	vi.useFakeTimers({ toFake: ["Date"] });
	vi.setSystemTime(new Date(localTime));
	const service: ContactService = {
		now: () => serverNow,
		list: async () => [contact],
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
	const mount = () =>
		renderHook(
			() => {
				const query = useContacts();
				const now = useOperationClock(query.dataUpdatedAt);
				return {
					ready: query.isSuccess,
					dashboard: selectDashboard(query.data ?? [], "today", now),
				};
			},
			{
				wrapper: ({ children }: { children: ReactNode }) =>
					createElement(ContactProvider, { service, children }),
			},
		);
	for (let reload = 0; reload < 2; reload++) {
		const hook = mount();
		await waitFor(() => expect(hook.result.current.ready).toBe(true));
		expect(hook.result.current.dashboard.metrics.total).toBe(1);
		expect(hook.result.current.dashboard.activity[0]?.reference).toBe("1238");
		hook.unmount();
	}
});
