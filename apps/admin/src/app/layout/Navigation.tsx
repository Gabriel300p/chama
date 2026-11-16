import { appPathname } from "@chama/config/navigation";
import {
	ChatsCircleIcon,
	ClockCounterClockwiseIcon,
	GearSixIcon,
	SquaresFourIcon,
} from "@phosphor-icons/react";
import { Link, useRouterState, useSearch } from "@tanstack/react-router";
import { navLink } from "./styles";

const items = [
	{ path: "/", label: "Visão geral", icon: SquaresFourIcon },
	{ path: "/contatos", label: "Contatos", icon: ChatsCircleIcon },
	{ path: "/atividade", label: "Atividade", icon: ClockCounterClockwiseIcon },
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
		<nav aria-label="Navegação da operação" className="space-y-2">
			{items.map(({ path: target, label, icon: Icon }) => (
				<Link
					key={target}
					to={target}
					search={{
						...search,
						view: undefined,
						page: 1,
						pageSize:
							path === "/configuracoes" || target === "/configuracoes"
								? undefined
								: search.pageSize,
						section: target === "/configuracoes" ? search.section : undefined,
						period:
							(target === "/" || target === "/atividade") &&
							search.period === "all"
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
