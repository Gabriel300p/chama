import PublicFronts from "../../../../../packages/config/public-fronts.json";
export const ProductApps = [
	{
		key: "loja",
		name: "Loja",
		role: "Pedir retorno",
		port: 17443,
		localPort: 4320,
	},
	{
		key: "entregador",
		name: "Entregador",
		role: "Retornar e confirmar",
		port: 21443,
		localPort: 4321,
	},
	{
		key: "admin",
		name: "Admin",
		role: "Acompanhar a operação",
		port: 20443,
		localPort: 4322,
	},
] as const;

/** Resolve the public Central and private previews without changing their build roots. */
export function demoOrigin(app: (typeof ProductApps)[number]) {
	if (import.meta.env.VITE_PUBLIC_DEMO === "true") return PublicFronts[app.key];
	return typeof window !== "undefined" &&
		["localhost", "127.0.0.1"].includes(window.location.hostname)
		? `http://${window.location.hostname}:${app.localPort}`
		: `https://pure-pandora.tail323ebb.ts.net:${app.port}`;
}

/** The brand landing has its own app and remains separate from the brand guide. */
export function brandLandingUrl() {
	if (import.meta.env.VITE_PUBLIC_DEMO === "true") return PublicFronts.marca;
	return typeof window !== "undefined" &&
		["localhost", "127.0.0.1"].includes(window.location.hostname)
		? `http://${window.location.hostname}:4324`
		: "https://pure-pandora.tail323ebb.ts.net:18443/";
}
