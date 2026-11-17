import { configuredDelivery } from "./push/delivery";
import { createContactServer } from "./server";
import { startupSnapshot } from "./startup-snapshot";

const port = Number(process.env.CHAMA_API_PORT ?? 4330);
if (!Number.isInteger(port) || port < 1 || port > 65535)
	throw new Error("CHAMA_API_PORT inválida");
const publicMode = process.env.CHAMA_PUBLIC_DEMO === "true";
const handoff = startupSnapshot(process.env.CHAMA_STARTUP_SNAPSHOT);
const app = createContactServer({
	store: handoff?.store,
	publicMode,
	push: configuredDelivery(),
	...(process.env.CHAMA_ALLOWED_ORIGINS
		? { allowedOrigins: process.env.CHAMA_ALLOWED_ORIGINS.split(",") }
		: {}),
});
app.server.listen(port, "127.0.0.1", () => {
	handoff?.consumed();
	console.log(
		`Chama API: http://127.0.0.1:${port} (${publicMode ? "demonstração pública compartilhada" : "preview privado compartilhado"} em memória)`,
	);
});
for (const signal of ["SIGINT", "SIGTERM"] as const)
	process.once(signal, () => {
		void app.close().then(() => process.exit(0));
	});
