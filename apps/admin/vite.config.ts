import { fileURLToPath } from "node:url";
import tailwind from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Connect, defineConfig, type Plugin } from "vite";
import { apiProxy } from "../../packages/config/api-proxy";
import Ports from "../../packages/config/dev-ports.json";

const redirectLegacyAdmin: Connect.NextHandleFunction = (
	request,
	response,
	next,
) => {
	if (
		request.headers.host === "pure-pandora.tail323ebb.ts.net:19443" &&
		(request.method === "GET" || request.method === "HEAD")
	) {
		response.writeHead(302, {
			Location: `https://pure-pandora.tail323ebb.ts.net:20443${request.url ?? "/"}`,
		});
		response.end();
		return;
	}
	next();
};
const legacyAdminRedirect: Plugin = {
	name: "chama-admin-legacy-preview",
	configureServer(server) {
		server.middlewares.use(redirectLegacyAdmin);
	},
	configurePreviewServer(server) {
		server.middlewares.use(redirectLegacyAdmin);
	},
};
export default defineConfig({
	base: process.env.CHAMA_BUILD_BASE ?? "/",
	root: fileURLToPath(new URL(".", import.meta.url)),
	plugins: [legacyAdminRedirect, react(), tailwind()],
	server: {
		proxy: apiProxy,
		host: "0.0.0.0",
		port: Ports.admin,
		strictPort: true,
		allowedHosts: ["pure-pandora.tail323ebb.ts.net"],
	},
	preview: {
		proxy: apiProxy,
		host: "0.0.0.0",
		port: Ports.admin + 100,
		strictPort: true,
		allowedHosts: ["pure-pandora.tail323ebb.ts.net"],
	},
	build: {
		outDir: process.env.CHAMA_OUTPUT_DIR ?? "dist",
		emptyOutDir: !process.env.CHAMA_OUTPUT_DIR,
	},
});
