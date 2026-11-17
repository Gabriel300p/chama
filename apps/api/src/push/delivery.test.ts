import { createECDH, randomBytes } from "node:crypto";
import { afterEach, expect, it, vi } from "vitest";
import * as webpush from "web-push";
import { configuredDelivery } from "./delivery";

afterEach(() => vi.unstubAllEnvs());
it("loads the installed ESM sender and generates an encrypted VAPID request without exposing its private key", () => {
	const keys = webpush.generateVAPIDKeys();
	vi.stubEnv("CHAMA_VAPID_PUBLIC_KEY", keys.publicKey);
	vi.stubEnv("CHAMA_VAPID_PRIVATE_KEY", keys.privateKey);
	vi.stubEnv("CHAMA_VAPID_SUBJECT", "https://chama-portfolio.vercel.app");
	expect(configuredDelivery()?.publicKey).toBe(keys.publicKey);
	const receiver = createECDH("prime256v1");
	receiver.generateKeys();
	const details = webpush.generateRequestDetails(
		{
			endpoint: "https://fcm.googleapis.com/fcm/send/test",
			keys: {
				p256dh: receiver.getPublicKey().toString("base64url"),
				auth: randomBytes(16).toString("base64url"),
			},
		},
		"Conteúdo privado",
		{
			vapidDetails: { subject: "https://chama-portfolio.vercel.app", ...keys },
			TTL: 120,
		},
	);
	expect(details.headers.Authorization).toMatch(/^vapid /);
	expect(details.headers.TTL).toBe(120);
	expect(details.body?.toString()).not.toContain("Conteúdo privado");
	expect(JSON.stringify(details)).not.toContain(keys.privateKey);
});
