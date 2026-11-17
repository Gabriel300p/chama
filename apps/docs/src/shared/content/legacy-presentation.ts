/** Compatibility only: the Central now owns the complete reading experience. */
export const LegacyPresentationRoutes = [
	{ path: "/apresentacao", to: "/" },
	{ path: "/apresentacao/problema", to: "/product/overview" },
	{ path: "/apresentacao/decisoes", to: "/product/decisions" },
	{ path: "/apresentacao/solucao", to: "/product/journey" },
	{ path: "/apresentacao/marca", to: "/brand" },
	{ path: "/apresentacao/construcao", to: "/engineering/process" },
	{ path: "/apresentacao/evidencias", to: "/product/delivery" },
];
