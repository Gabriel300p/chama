import { fileURLToPath } from "node:url";
import tailwind from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import Ports from "../../packages/config/dev-ports.json";
import { prepareBrandAssets } from "./tools/brand-assets";
import { centralSearchIndex } from "./tools/search/index";
export default defineConfig(({ command, isPreview }) => ({
	root: fileURLToPath(new URL(".", import.meta.url)),
	plugins: [react(), tailwind(), centralSearchIndex()],
	publicDir: command === "serve" && isPreview ? false : prepareBrandAssets(),
	server: { host: "0.0.0.0", port: Ports.docs, strictPort: true },
	preview: { host: "0.0.0.0", port: Ports.docs + 100, strictPort: true },
	build: {
		outDir: process.env.CHAMA_OUTPUT_DIR ?? "dist",
		emptyOutDir: !process.env.CHAMA_OUTPUT_DIR,
	},
}));
