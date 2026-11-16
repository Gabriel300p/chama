import { apiProxy } from "../../packages/config/api-proxy";
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import Ports from '../../packages/config/dev-ports.json';
export default defineConfig({
 base: process.env.CHAMA_BUILD_BASE ?? "/",
 root: fileURLToPath(new URL('.', import.meta.url)), plugins: [react(), tailwind()],
 server: { proxy: apiProxy, host: '0.0.0.0', port: Ports.entregador, strictPort: true },
 preview: { proxy: apiProxy, host: '0.0.0.0', port: Ports.entregador+100, strictPort: true },
 build: { outDir: process.env.CHAMA_OUTPUT_DIR ?? 'dist', emptyOutDir: !process.env.CHAMA_OUTPUT_DIR }
});