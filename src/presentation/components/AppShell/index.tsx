import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
	ArrowUpRight,
	Bell,
	CircleCheck,
	LayoutDashboard,
	MessageSquare,
	Settings2,
	ShieldCheck,
	Store,
	Truck,
} from "lucide-react";
import { useChama } from "#/presentation/hooks/useChama";
import { Brand } from "../Brand";
import { HelpDialog } from "../HelpDialog";
import type { AppShellProps } from "./types";

const Profiles = [
	{ id: "solicitante", label: "Solicitante", to: "/", icon: Store },
	{ id: "entregador", label: "Entregador", to: "/entregador", icon: Truck },
	{ id: "admin", label: "Admin", to: "/admin", icon: LayoutDashboard },
] as const;

const PageLabels = {
	solicitante: "Solicitar contato",
	entregador: "Meus chamados",
	admin: "Visão geral",
};

function AppShell({ profile, children }: AppShellProps) {
	const { settings, requests } = useChama();
	const location = useLocation();
	const navigate = useNavigate();
	const pending = requests.filter(
		(request) => request.status === "pendente",
	).length;
	const currentProfile =
		Profiles.find((item) => item.id === profile) ?? Profiles[0];
	const ProfileIcon = currentProfile.icon;
	const isAdmin = profile === "admin";
	const avatarName =
		profile === "entregador" ? settings.driverName : settings.storeName;
	const initials = avatarName
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part.slice(0, 1))
		.join("")
		.toLocaleUpperCase("pt-BR");
	return (
		<div className="app-shell">
			<a className="skip-link" href="#conteudo">
				Pular para o conteúdo
			</a>
			<aside className="sidebar" aria-label="Navegação principal">
				<Link to="/" className="brand-link" aria-label="Chama, início">
					<Brand />
				</Link>
				<div className="workspace-label">
					<span className="workspace-avatar">
						<Store size={17} />
					</span>
					<span>
						<strong>{settings.storeName}</strong>
						<small>Operação WeFind</small>
					</span>
				</div>
				<p className="nav-section-label">SEU ESPAÇO</p>
				<nav className="sidebar-nav">
					<Link
						to={currentProfile.to}
						search={{ status: "todos", busca: "", periodo: "todos" }}
						className="sidebar-link"
						data-active={location.pathname !== "/configuracoes"}
					>
						<ProfileIcon size={19} />
						{PageLabels[profile]}
						{profile === "entregador" && pending > 0 ? (
							<span className="nav-count">{pending}</span>
						) : null}
					</Link>
					{isAdmin ? (
						<Link
							to="/configuracoes"
							className="sidebar-link"
							data-active={location.pathname === "/configuracoes"}
						>
							<Settings2 size={19} />
							Configurações
						</Link>
					) : (
						<a
							href={profile === "solicitante" ? "#recentes" : "#chamados"}
							className="sidebar-link"
						>
							<MessageSquare size={19} />
							{profile === "solicitante"
								? "Meus contatos"
								: "Solicitações recebidas"}
						</a>
					)}
				</nav>
				<div className="sidebar-note">
					<span className="note-orbit">
						<MessageSquare size={24} strokeWidth={1.5} />
					</span>
					<h3>
						Uma boa entrega
						<br />
						começa com uma conversa.
					</h3>
					<p>Conecte quem precisa de ajuda a quem pode resolver.</p>
					<span className="note-line" />
				</div>
				<div className="sidebar-bottom">
					<HelpDialog />
					<div className="sidebar-footer">
						<ShieldCheck size={14} />
						<span>Contato com privacidade</span>
						<ArrowUpRight size={13} />
					</div>
				</div>
			</aside>
			<div className="app-body">
				<header className="topbar">
					<div className="breadcrumb">
						<span className="mobile-brand">
							<Brand />
						</span>
						<span className="desktop-breadcrumb">
							Operação <span>/</span> <strong>{currentProfile.label}</strong>
						</span>
					</div>
					<div className="profile-control">
						<span className="profile-label">Explorar como</span>
						<nav className="profile-tabs" aria-label="Alternar perfil">
							{Profiles.map(({ id, label, to, icon: Icon }) => (
								<Link
									key={id}
									to={to}
									search={{ status: "todos", busca: "", periodo: "todos" }}
									data-active={profile === id}
									aria-current={profile === id ? "page" : undefined}
								>
									<Icon size={14} aria-hidden="true" />
									{label}
								</Link>
							))}
						</nav>
						<label className="mobile-profile">
							<span className="sr-only">Alternar perfil</span>
							<select
								value={profile}
								onChange={(event) => {
									const destination = Profiles.find(
										(item) => item.id === event.target.value,
									);
									if (destination)
										void navigate({
											to: destination.to,
											search: { status: "todos", busca: "", periodo: "todos" },
										});
								}}
							>
								{Profiles.map(({ id, label }) => (
									<option key={id} value={id}>
										{label}
									</option>
								))}
							</select>
						</label>
					</div>
					<div className="mobile-help">
						<HelpDialog compact />
					</div>
					<span
						className="account-avatar"
						title={`Perfil ${currentProfile.label}`}
					>
						{isAdmin ? "AD" : initials}
					</span>
				</header>
				<div className="session-bar">
					<span>
						<span
							className="live-dot"
							data-paused={!settings.acceptingRequests}
						/>
						{settings.acceptingRequests
							? "Operação disponível"
							: "Novos contatos pausados"}
					</span>
					<span>
						<Bell size={13} aria-hidden="true" />
						Demonstração · avisos simulados
					</span>
				</div>
				{isAdmin ? (
					<nav
						className="mobile-admin-nav"
						aria-label="Navegação administrativa"
					>
						<Link
							to="/admin"
							search={{ status: "todos", busca: "", periodo: "todos" }}
						>
							Visão geral
						</Link>
						<Link to="/configuracoes">Configurações</Link>
					</nav>
				) : null}
				<main id="conteudo" className="page-content" tabIndex={-1}>
					{children}
				</main>
				<footer className="page-footer">
					<span>
						<CircleCheck size={14} aria-hidden="true" />
						Feito para aproximar.
					</span>
					<span>
						Chama · WeFind <span className="footer-divider">/</span> Protótipo
						de demonstração
					</span>
				</footer>
			</div>
		</div>
	);
}

export { AppShell };
