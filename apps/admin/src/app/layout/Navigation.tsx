import { appPathname } from "@chama/config/navigation";
import {
	ChatsCircleIcon,
	GearSixIcon,
	SquaresFourIcon,
	StorefrontIcon,
	UserIcon,
} from "@phosphor-icons/react";
import { Link, useRouterState, useSearch } from "@tanstack/react-router";
import { navLink } from "./variants";

const items = [
	{ path: "/", label: "Visão geral", icon: SquaresFourIcon },
	{ path: "/contatos", label: "Contatos", icon: ChatsCircleIcon },
	{ path: "/lojas", label: "Lojas", icon: StorefrontIcon },
	{ path: "/entregadores", label: "Entregadores", icon: UserIcon },
	{ path: "/configuracoes", label: "Configurações", icon: GearSixIcon },
] as const;
function Navigation({
	collapsed = false,
	close,
}: {
	collapsed?: boolean;
	close?: () => void;
}) {
	const path = useRouterState({
		select: (state) => appPathname(state.location.pathname),
	});
	const search = useSearch({ strict: false });
	return (
		<nav
			id={close ? undefined : "admin-navigation"}
			aria-label="Navegação da operação"
			className="space-y-1.5"
		>
			{items.map(({ path: target, label, icon: Icon }) => (
				<Link
					key={target}
					to={target}
					search={{
						...(path === target
							? search
							: {
									scenario: search.scenario,
									settingsScenario: search.settingsScenario,
									period: search.period,
								}),
						view: undefined,
						page: 1,
						pageSize:
							path === "/configuracoes" || target === "/configuracoes"
								? undefined
								: search.pageSize,
						period:
							target === "/" && search.period === "all"
								? "today"
								: search.period,
					}}
					className={navLink({ active: path === target, collapsed })}
					aria-current={path === target ? "page" : undefined}
					aria-label={label}
					title={collapsed ? label : undefined}
					onClick={close}
				>
					<Icon
						className={`size-5 shrink-0 ${path === target ? "text-primary" : ""}`}
						weight={path === target ? "fill" : "regular"}
						aria-hidden="true"
					/>
					{!collapsed && <span>{label}</span>}
				</Link>
			))}
		</nav>
	);
}
export { Navigation };
