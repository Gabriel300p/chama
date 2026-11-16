import { defineConfig } from "vitest/config";
export default defineConfig({
	test: { include: ["packages/data/src/**/*.test.tsx"], environment: "jsdom" },
});
