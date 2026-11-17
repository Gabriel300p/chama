import { expect, it } from "vitest";
import { contact } from "../../notifications/Notifications/testContacts";
import { indexConversations, oldestPending } from "./conversations";

it("indexes without mutating the snapshot and selects the oldest pending in one pass", () => {
	const newer = { ...contact("new"), createdAt: "2026-11-16T12:30:00Z" };
	const older = { ...contact("old"), createdAt: "2026-11-16T12:00:00Z" };
	const history = {
		...contact("done"),
		status: "attended" as const,
		attendedAt: "2026-11-16T12:40:00Z",
	};
	const source = [newer, history, older];
	const index = indexConversations(source);
	expect(index.pending.map((c) => c.id)).toEqual(["old", "new"]);
	expect(index.history).toEqual([history]);
	expect(index.byId.get("done")).toBe(history);
	expect(source).toEqual([newer, history, older]);
	expect(oldestPending(source, "old")).toBe(newer);
	expect(oldestPending([history], "old")).toBeUndefined();
});
