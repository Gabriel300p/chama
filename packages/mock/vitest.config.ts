import { defineConfig } from "vitest/config";
export default defineConfig({ test: { include: ["packages/mock/src/**/*.test.ts"], environment: "node" } });
