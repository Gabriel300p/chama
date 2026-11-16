import { apiProxy } from "../../packages/config/api-proxy";
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import Ports from '../../packages/config/dev-ports.json';
export default defineConfig({
 root: fileURLToPath(new URL('.', import.meta.url)), plugins: [react(), tailwind()],
 server: { proxy: apiProxy, host: '0.0.0.0', port: Ports.loja, strictPort: true },
 preview: { proxy: apiProxy, host: '0.0.0.0', port: Ports.loja+100, strictPort: true },
 build: { outDir: 'dist' }
});