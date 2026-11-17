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

/** Local development uses native ports; published and shared links use canonical fronts. */
export function demoOrigin(app: (typeof ProductApps)[number]) {
	return typeof window !== "undefined" &&
		["localhost", "127.0.0.1"].includes(window.location.hostname) &&
		import.meta.env.VITE_PUBLIC_DEMO !== "true"
		? `http://${window.location.hostname}:${app.localPort}`
		: PublicFronts[app.key];
}
export function brandLandingUrl() {
	return typeof window !== "undefined" &&
		["localhost", "127.0.0.1"].includes(window.location.hostname) &&
		import.meta.env.VITE_PUBLIC_DEMO !== "true"
		? `http://${window.location.hostname}:4324`
		: PublicFronts.marca;
}
