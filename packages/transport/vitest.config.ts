import { defineConfig } from "vitest/config";
export default defineConfig({ test: { include: ["packages/transport/src/**/*.test.ts"], environment: "node" } });
