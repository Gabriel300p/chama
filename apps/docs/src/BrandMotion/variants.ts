import type { LogoVariant } from "./types";

export const logoVariants: Record<
	LogoVariant,
	{ title: string; duration: number; description: string; use: string }
> = {
	intro: {
		title: "Pode chegar.",
		duration: 3,
		description:
			"A chama aparece. O nome vem logo depois. Uma abertura com tempo para reconhecer.",
		use: "Intro de vídeo",
	},
	loading: {
		title: "Um instante de calor.",
		duration: 1.6,
		description:
			"Uma respiração de luz no símbolo. O começo e o fim se encontram, sem pressa.",
		use: "Loading · loop",
	},
	outro: {
		title: "A conversa continua.",
		duration: 2,
		description:
			"As linhas se aproximam e a assinatura fica. Um encerramento que deixa espaço.",
		use: "Vinheta de encerramento",
	},
	social: {
		title: "Perto, em qualquer tela.",
		duration: 3,
		description:
			"Símbolo, nome e linhas de encontro. Uma assinatura para os pequenos intervalos do feed.",
		use: "Redes sociais",
	},
};
