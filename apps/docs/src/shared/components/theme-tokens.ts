import reference from "@chama/assets/tokens/ui-dark.json";

export const TokenLabels: Record<string, string> = {
	background: "Fundo",
	surface: "Superfície",
	surfaceRaised: "Elevação",
	textPrimary: "Texto principal",
	textSecondary: "Texto secundário",
	borderSubtle: "Divisória",
	borderControl: "Limite do controle",
	actionBackground: "Ação",
	actionText: "Texto na ação",
	actionHover: "Hover",
	actionPressed: "Pressionado",
	focus: "Foco",
	supportBackground: "Apoio",
	supportText: "Texto no apoio",
	disabledBackground: "Indisponível · fundo",
	disabledText: "Indisponível · texto",
	success: "Sucesso",
	warning: "Atenção",
	error: "Erro",
	info: "Informação",
	link: "Link",
};
export const TokenRoles = [...Object.keys(reference.roles), "link"];
export const tokenVariable = (role: string) =>
	`--chama-ui-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
