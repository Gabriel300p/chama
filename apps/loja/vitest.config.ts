import { defineConfig } from "vitest/config";
export default defineConfig({
	test: { include: ["apps/loja/src/**/*.test.{ts,tsx}"], environment: "node" },
});
