import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { mockPlugin } from "./server/plugin";

const root = fileURLToPath(new URL(".", import.meta.url));
const config = defineConfig({
	root,
	publicDir: false,
	resolve: {
		alias: { "#": fileURLToPath(new URL("../../src", import.meta.url)) },
	},
	plugins: [react(), tailwindcss(), mockPlugin()],
	server: { host: "0.0.0.0", port: 4310, strictPort: true },
	preview: { host: "0.0.0.0", port: 4311, strictPort: true },
	build: {
		outDir: "dist",
		rollupOptions: {
			input: {
				index: `${root}index.html`,
				loja: `${root}loja.html`,
				entregador: `${root}entregador.html`,
				cenarios: `${root}cenarios.html`,
			},
		},
	},
});
export default config;
