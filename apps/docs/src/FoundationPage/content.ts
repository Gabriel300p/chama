import colors from "@chama/assets/tokens/cores.json";

export const FoundationChapters = [
	{ path: "/foundations", label: "Visão geral" },
	{ path: "/foundations/colors", label: "Cor" },
	{ path: "/foundations/typography", label: "Tipografia" },
	{ path: "/foundations/layout", label: "Composição" },
	{ path: "/foundations/iconography", label: "Ícones" },
	{ path: "/foundations/interaction", label: "Interação e movimento" },
	{ path: "/components", label: "Em uso" },
] as const;

export const BrandPalette = colors.filter(
	(color) => color.id !== "laranja-luz",
);
export const TypeScale = [
	{
		role: "Título",
		family: "Bricolage Grotesque",
		size: "28–42 px",
		leading: "1,2",
		weight: "550",
	},
	{
		role: "Seção",
		family: "Bricolage Grotesque",
		size: "22 px",
		leading: "1,35",
		weight: "550",
	},
	{
		role: "Mensagem",
		family: "Manrope",
		size: "16 px",
		leading: "24 px",
		weight: "400",
	},
	{
		role: "Rótulo",
		family: "Manrope",
		size: "14 px",
		leading: "20 px",
		weight: "600–650",
	},
] as const;
