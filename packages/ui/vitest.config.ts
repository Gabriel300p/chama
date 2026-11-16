import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
export default defineConfig({
	plugins: [react()],
	test: {
		setupFiles: ["packages/ui/src/test/setup.ts"],
		include: ["packages/ui/src/**/*.test.{ts,tsx}"],
		environment: "jsdom",
	},
});
