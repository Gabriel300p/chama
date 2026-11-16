import { Brand, Button } from "@chama/ui";
import {
	ChatsCircleIcon,
	ClockCounterClockwiseIcon,
	SidebarSimpleIcon,
	SquaresFourIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";

const Items = [
	{ id: "overview", path: "/", label: "Visão geral", icon: SquaresFourIcon },
	{
		id: "contacts",
		path: "/contatos",
		label: "Contatos",
		icon: ChatsCircleIcon,
	},
	{
		id: "activity",
		path: "/atividade",
		label: "Atividade",
		icon: ClockCounterClockwiseIcon,
	},
];
function Sidebar({
	view,
	collapsed,
	toggle,
}: {
	view: string;
	collapsed: boolean;
	toggle: () => void;
}) {
	return (
		<aside className="admin-sidebar" data-collapsed={collapsed}>
			<div className="sidebar-brand">
				<Brand compact={collapsed} href={import.meta.env.BASE_URL} />
				<Button
					variant="ghost"
					size="icon"
					onClick={toggle}
					aria-label={collapsed ? "Expandir navegação" : "Recolher navegação"}
				>
					<SidebarSimpleIcon size={20} />
				</Button>
			</div>
			<nav aria-label="Navegação da operação">
				{Items.map(({ id, path, label, icon: Icon }) => (
					<Link
						key={id}
						to={path}
						search={(prev: Record<string, unknown>) => ({
							...prev,
							view: undefined,
							page: 1,
						})}
						aria-current={view === id ? "page" : undefined}
						aria-label={label}
						title={label}
					>
						<Icon
							size={22}
							weight={view === id ? "fill" : "regular"}
							aria-hidden="true"
						/>
						<span>{label}</span>
					</Link>
				))}
			</nav>
			<div className="sidebar-bottom">
				<span className="workspace-avatar">OP</span>
				<div>
					<strong>Operação Chama</strong>
					<a href={`${import.meta.env.BASE_URL}__demo`}>Demonstração</a>
				</div>
			</div>
		</aside>
	);
}
export { Sidebar };
