export const BACKLOG_PATH = "/product/backlog";

/** This lightweight registry also supplies shell metadata without loading the visual pages. */
export const BacklogRoutes = [
	{
		id: "B11",
		slug: "registro-retorno-contestacao",
		label: "Registro de retorno e contestação",
	},
	{ id: "B10", slug: "chat-com-ia", label: "Chat com IA" },
	{ id: "B04", slug: "apoio-operacional", label: "Auxílio da operação" },
	{ id: "B09", slug: "confirmacao-bilateral", label: "Confirmação bilateral" },
	{ id: "B01", slug: "perfis-de-usuario", label: "Perfis de usuário" },
	{ id: "B06", slug: "temas-claro-escuro", label: "Modos claro e escuro" },
	{ id: "B02", slug: "cadastros-e-vinculos", label: "Cadastros e vínculos" },
	{
		id: "B05",
		slug: "correcao-de-atendimento",
		label: "Correção de atendimento",
	},
	{ id: "B08", slug: "periodo-personalizado", label: "Período personalizado" },
	{ id: "V01", slug: "compreensao-do-fluxo", label: "Compreensão do fluxo" },
	{ id: "V02", slug: "uso-movel", label: "Uso móvel" },
	{ id: "O01", slug: "operacao-real", label: "Operação real" },
	{ id: "B03", slug: "multiplas-lojas", label: "Um entregador, várias lojas" },
	{ id: "B07", slug: "case-de-portfolio", label: "Aprofundamento da Central" },
	{ id: "H01", slug: "pwa-entregador", label: "PWA do Entregador" },
	{ id: "H02", slug: "notificacoes-push", label: "Notificações push" },
] as const;

export type BacklogId = (typeof BacklogRoutes)[number]["id"];
const routesById = new Map<string, (typeof BacklogRoutes)[number]>(
	BacklogRoutes.map((route) => [route.id, route]),
);
const routesByPath = new Map<string, (typeof BacklogRoutes)[number]>(
	BacklogRoutes.map((route) => [`${BACKLOG_PATH}/${route.slug}`, route]),
);
export function backlogRoute(id: string) {
	return routesById.get(id.toUpperCase());
}
export function backlogRouteAt(path: string) {
	return routesByPath.get(path);
}
export function backlogHref(id: string) {
	const route = backlogRoute(id);
	if (!route) throw new Error(`Missing backlog page for ${id}`);
	return `${BACKLOG_PATH}/${route.slug}`;
}
export function isBacklogPath(path: string) {
	return path === BACKLOG_PATH || path.startsWith(`${BACKLOG_PATH}/`);
}
