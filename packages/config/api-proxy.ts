const apiProxy = { "/api": { target: process.env.CHAMA_API_TARGET ?? "http://127.0.0.1:4330", changeOrigin: true, timeout: 0, proxyTimeout: 0 } };
export { apiProxy };
