import {
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ContactStore } from "@chama/mock";
import { afterEach, expect, it } from "vitest";
import { startupSnapshot } from "./startup-snapshot";

const paths: string[] = [];
function fixture() {
	const dir = mkdtempSync(join(tmpdir(), "chama-handoff-"));
	paths.push(dir);
	return { dir, path: join(dir, "startup.json") };
}
afterEach(() => {
	for (const path of paths.splice(0))
		rmSync(path, { recursive: true, force: true });
});
it("keeps contacts, operation identity, revision and settings until the new listener consumes the handoff", () => {
	const { dir, path } = fixture();
	const original = new ContactStore();
	original.revision = 7;
	original.settings.setAttentionMinutes(23);
	original.settings.setAvailability({
		storeId: "esquina",
		paused: true,
		reason: "Intervalo",
	});
	writeFileSync(
		path,
		JSON.stringify({
			...original.snapshot(),
			settings: original.settings.read(),
		}),
		{ mode: 0o600 },
	);
	const restored = startupSnapshot(path);
	expect(restored?.store.snapshot()).toEqual(original.snapshot());
	expect(restored?.store.settings.read()).toEqual(original.settings.read());
	expect(readFileSync(path, "utf8")).toContain(original.sessionId);
	restored?.consumed();
	expect(readdirSync(dir)[0]).toMatch(/^startup.json.applied-/);
	expect(startupSnapshot(path)).toBeUndefined();
});
it("does not silently replace a malformed handoff with demo data", () => {
	const { path } = fixture();
	writeFileSync(path, '{"sessionId":"invalid"}');
	expect(() => startupSnapshot(path)).toThrow();
	expect(readFileSync(path, "utf8")).toContain("invalid");
});
it("keeps the usual in-memory startup when no handoff is configured", () => {
	expect(startupSnapshot(undefined)).toBeUndefined();
});
