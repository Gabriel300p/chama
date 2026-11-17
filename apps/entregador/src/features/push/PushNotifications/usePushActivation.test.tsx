// @vitest-environment jsdom
import { Participants } from "@chama/domain";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const fixture = vi.hoisted(() => ({
	now: 1000000,
	permission: "granted" as NotificationPermission,
	enabled: true,
	supported: true,
	needsInstall: false,
	subscribed: false,
	invitation: vi.fn(),
	redeem: vi.fn(),
	bind: vi.fn(),
	browserSubscription: vi.fn(),
	requestPermission: vi.fn(),
}));
vi.mock("@chama/data", () => ({
	usePushConfiguration: () => ({
		data: {
			enabled: fixture.enabled,
			publicKey: "public-key",
			sessionId: "session",
		},
	}),
	usePushDevice: () => ({
		data: { subscribed: fixture.subscribed },
		isPending: false,
	}),
	usePushSubscription: () => ({ mutateAsync: fixture.bind }),
}));
vi.mock("@chama/transport", () => ({
	HttpPushService: class {
		configuration = async () => ({ sessionId: "session" });
		invitation = fixture.invitation;
		redeem = fixture.redeem;
	},
}));
vi.mock("./browser", () => ({
	browserNeedsInstallation: () => fixture.needsInstall,
	pushSupported: () => fixture.supported,
	initialInvitation: () => "",
	readDevice: () => null,
	retainInvitation: vi.fn(),
	clearInvitation: vi.fn(),
	saveDevice: vi.fn(),
	invitationToken: (value: string) => value,
	registration: async () => ({}),
	browserSubscription: fixture.browserSubscription,
}));

import { usePushActivation } from "./usePushActivation";

beforeEach(() => {
	fixture.now = 1000000;
	fixture.permission = "granted";
	fixture.enabled = true;
	fixture.supported = true;
	fixture.needsInstall = false;
	fixture.subscribed = false;
	vi.spyOn(Date, "now").mockImplementation(() => fixture.now);
	vi.stubGlobal("Notification", {
		get permission() {
			return fixture.permission;
		},
		requestPermission: fixture.requestPermission,
	});
	fixture.invitation.mockResolvedValue({ token: "invitation" });
	fixture.redeem.mockImplementation(async () => ({
		token: `device-${fixture.now}`,
		sessionId: "session",
		courierId: Participants[0].courierId,
		expiresAt: fixture.now + 7200000,
	}));
	fixture.bind.mockImplementation(async () => {
		fixture.subscribed = true;
	});
	fixture.browserSubscription.mockImplementation(async (_key, permission) => {
		if ((await permission) !== "granted")
			throw new Error("Avisos não permitidos.");
		return {
			toJSON: () => ({
				endpoint: "https://fcm.googleapis.com/fcm/send/test",
				keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
			}),
		};
	});
});
afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	vi.resetAllMocks();
});

it("renova o vínculo expirado sem recarregar e sem repetir a solicitação de permissão", async () => {
	const { result, rerender } = renderHook(() =>
		usePushActivation(Participants[0]),
	);
	await waitFor(() => expect(result.current.active).toBe(true));
	expect(fixture.redeem).toHaveBeenCalledTimes(1);
	fixture.now += 7200001;
	fixture.subscribed = false;
	rerender();
	await waitFor(() => expect(fixture.redeem).toHaveBeenCalledTimes(2));
	await waitFor(() => expect(result.current.active).toBe(true));
	expect(fixture.requestPermission).not.toHaveBeenCalled();
});

it("não repete automaticamente uma renovação com falha e permite tentar de novo", async () => {
	const { result, rerender } = renderHook(() =>
		usePushActivation(Participants[0]),
	);
	await waitFor(() => expect(result.current.active).toBe(true));
	fixture.now += 7200001;
	fixture.subscribed = false;
	fixture.invitation.mockRejectedValueOnce(new Error("Sem conexão"));
	rerender();
	await waitFor(() => expect(result.current.error).toBe("Sem conexão"));
	rerender();
	expect(fixture.invitation).toHaveBeenCalledTimes(2);
	await act(async () => {
		await result.current.activate();
	});
	expect(result.current.active).toBe(true);
	expect(result.current.error).toBe("");
});

it("pede permissão somente na ação da pessoa e mantém o app disponível após recusa", async () => {
	fixture.permission = "default";
	fixture.requestPermission.mockImplementation(async () => {
		fixture.permission = "denied";
		return "denied";
	});
	const { result } = renderHook(() => usePushActivation(Participants[0]));
	expect(fixture.requestPermission).not.toHaveBeenCalled();
	await act(async () => {
		await result.current.activate();
	});
	expect(fixture.requestPermission).toHaveBeenCalledTimes(1);
	expect(fixture.invitation).not.toHaveBeenCalled();
	expect(result.current.active).toBe(false);
	expect(result.current.permission).toBe("denied");
	expect(result.current.error).toBe("Avisos não permitidos.");
});

it.each([
	"disabled",
	"unsupported",
	"installation",
])("não ativa push quando %s", async (condition) => {
	fixture.enabled = condition !== "disabled";
	fixture.supported = condition !== "unsupported";
	fixture.needsInstall = condition === "installation";
	const { result } = renderHook(() => usePushActivation(Participants[0]));
	await act(async () => {
		await result.current.activate();
	});
	expect(fixture.browserSubscription).not.toHaveBeenCalled();
	expect(fixture.redeem).not.toHaveBeenCalled();
});

it("recupera uma inscrição perdida no vínculo ainda válido", async () => {
	const { result, rerender } = renderHook(() =>
		usePushActivation(Participants[0]),
	);
	await waitFor(() => expect(result.current.active).toBe(true));
	fixture.subscribed = false;
	rerender();
	await waitFor(() => expect(fixture.bind).toHaveBeenCalledTimes(2));
	await waitFor(() => expect(result.current.active).toBe(true));
	expect(fixture.redeem).toHaveBeenCalledTimes(1);
	expect(fixture.requestPermission).not.toHaveBeenCalled();
});

it("recupera a ativação quando a pessoa permite nos ajustes após uma recusa", async () => {
	fixture.permission = "default";
	fixture.requestPermission.mockImplementation(async () => {
		fixture.permission = "denied";
		return "denied";
	});
	const { result } = renderHook(() => usePushActivation(Participants[0]));
	await act(async () => {
		await result.current.activate();
	});
	expect(result.current.permission).toBe("denied");
	fixture.permission = "granted";
	act(() => window.dispatchEvent(new Event("focus")));
	await waitFor(() => expect(result.current.active).toBe(true));
	expect(fixture.requestPermission).toHaveBeenCalledTimes(1);
	expect(fixture.redeem).toHaveBeenCalledTimes(1);
});
