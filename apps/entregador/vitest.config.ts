import { defineConfig } from "vitest/config";
export default defineConfig({ test: { include: ["apps/entregador/src/**/*.test.{ts,tsx}"], environment: "node" } });
