export type BacklogConcept =
	| "chat"
	| "support"
	| "confirmation"
	| "profile"
	| "theme";

/** Presentation only. Full product records remain in backlog.ts. */
export const BacklogHighlights: {
	id: string;
	concept: BacklogConcept;
	label: string;
	title: string;
	promise: string;
	featured?: boolean;
}[] = [
	{
		id: "B10",
		concept: "chat",
		label: "Comunicação",
		title: "Mais contexto. Menos desencontro.",
		promise:
			"Uma conversa integrada entre loja e entregador. O papel da IA segue em exploração.",
		featured: true,
	},
	{
		id: "B04",
		concept: "support",
		label: "Apoio humano",
		title: "Ninguém precisa resolver sozinho.",
		promise: "Um caminho para pedir ajuda e receber orientação da operação.",
	},
	{
		id: "B11",
		concept: "confirmation",
		label: "Retorno e correção",
		title: "Cada retorno tem um resultado.",
		promise:
			"O entregador registra. A Loja acompanha e pode contestar. Fluxo publicado na Loja, no Entregador e no Admin.",
	},
	{
		id: "B01",
		concept: "profile",
		label: "Identidade",
		title: "Cada pessoa tem seu lugar.",
		promise:
			"Um espaço próprio para informações e preferências de cada usuário.",
	},
	{
		id: "B06",
		concept: "theme",
		label: "Preferência",
		title: "O Chama no seu ritmo.",
		promise: "Uma experiência que acompanha a preferência de leitura.",
	},
];
