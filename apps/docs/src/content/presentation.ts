import PublicFronts from "../../../../packages/config/public-fronts.json";
export const PresentationSteps = [
	{
		slug: "problema",
		label: "O problema",
		title: "O bairro chama. Quem responde?",
		summary: "Uma ocorrência na loja precisa chegar a quem pode retornar.",
		time: "1 min",
	},
	{
		slug: "decisoes",
		label: "As escolhas",
		title: "Menos procura. Mais contexto.",
		summary:
			"Três decisões conectam a necessidade ao comportamento do produto.",
		time: "2 min",
	},
	{
		slug: "solucao",
		label: "O produto",
		title: "Um contato. Três perspectivas.",
		summary: "A loja solicita, o entregador retorna e a operação acompanha.",
		time: "3 min",
	},
	{
		slug: "marca",
		label: "A linguagem",
		title: "Uma identidade para aproximar.",
		summary: "O calor da marca encontra a clareza que a operação precisa.",
		time: "1 min",
	},
	{
		slug: "construcao",
		label: "A construção",
		title: "IA propõe. O critério decide.",
		summary:
			"Exploração, revisão humana e verificação ligam a ideia ao código.",
		time: "3 min",
	},
	{
		slug: "evidencias",
		label: "O que sabemos",
		title: "Demonstrar. Aprender. Evoluir.",
		summary:
			"Evidências técnicas sustentam a entrega; o uso real ainda precisa ser avaliado.",
		time: "2 min",
	},
] as const;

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

/** Resolve the public portfolio and private previews without changing their build roots. */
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
