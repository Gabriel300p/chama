import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const config = defineConfig({
	resolve: {
		alias: { "#": fileURLToPath(new URL("../../src", import.meta.url)) },
	},
	test: {
		include: ["prototypes/chama-interacao/server/**/*.test.ts"],
		environment: "node",
	},
});
export default config;
