import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import Ports from "../../packages/config/dev-ports.json";
import { prepareBrandAssets } from "./tools/brand-assets";

export default defineConfig(({ command, isPreview }) => ({
	root: fileURLToPath(new URL(".", import.meta.url)),
	plugins: [react()],
	publicDir: command === "serve" && isPreview ? false : prepareBrandAssets(),
	server: { host: "0.0.0.0", port: Ports.marca, strictPort: true },
	preview: { host: "0.0.0.0", port: Ports.marca + 100, strictPort: true },
	build: { outDir: "dist" },
}));
