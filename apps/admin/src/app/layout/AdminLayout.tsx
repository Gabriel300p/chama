import logo from "@chama/assets/logos/chama-horizontal-reverso.svg";
import symbol from "@chama/assets/logos/chama-simbolo-colorido.svg";
import { appPathname } from "@chama/config/navigation";
import { useContactRuntime } from "@chama/data";
import { ServiceNotice } from "@chama/ui/composites/service-notice";
import { Button } from "@chama/ui/primitives/button";
import { FlaskIcon, SidebarSimpleIcon } from "@phosphor-icons/react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { MobileNavigation } from "./MobileNavigation";
import { Navigation } from "./Navigation";
import { account, sidebar } from "./variants";

function AdminLayout() {
	const { service, connection } = useContactRuntime();
	const [collapsed, setCollapsed] = useState(false);
	const path = useRouterState({
		select: (state) => appPathname(state.location.pathname),
	});
	if (path === "/__demo") return <Outlet />;
	return (
		<>
			<a
				href="#admin-content"
				className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-lg bg-primary px-5 py-3 text-primary-foreground focus:translate-y-0"
			>
				Pular para conteúdo
			</a>
			<div className="relative flex h-dvh overflow-hidden bg-background">
				<aside className={sidebar({ collapsed })}>
					<Link
						to="/"
						className="mb-7 flex h-[76px] shrink-0 items-center justify-center rounded-xl"
						aria-label="Chama · Visão geral"
					>
						<img
							src={collapsed ? symbol : logo}
							alt="Chama"
							className={collapsed ? "h-9 w-8" : "h-auto w-[120px]"}
						/>
					</Link>
					<p
						className={`mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground ${collapsed ? "sr-only" : ""}`}
					>
						Operação
					</p>
					<Navigation collapsed={collapsed} />
					<div className="mt-auto pt-8">
						<div className={account({ collapsed })}>
							<span className="grid size-9 shrink-0 place-items-center rounded-full bg-admin-teal text-xs font-semibold text-admin-cream">
								OP
							</span>
							{!collapsed && (
								<div>
									<p className="text-xs font-semibold">Operação Chama</p>
									<p className="mt-1 text-[11px] text-muted-foreground">
										Administração
									</p>
								</div>
							)}
						</div>
					</div>
				</aside>
				<div className="flex min-w-0 flex-1 flex-col">
					<header className="flex h-[76px] shrink-0 items-center justify-between gap-2 bg-admin-shell/60 px-4 sm:px-8">
						<div className="flex min-w-0 items-center gap-2 sm:gap-3">
							<Button
								variant="ghost"
								size="icon"
								className="hidden min-h-12 min-w-12 lg:inline-flex"
								aria-label={
									collapsed ? "Expandir navegação" : "Recolher navegação"
								}
								aria-expanded={!collapsed}
								aria-controls="admin-navigation"
								onClick={() => setCollapsed((value) => !value)}
							>
								<SidebarSimpleIcon />
							</Button>
							<MobileNavigation />
							<img
								src={logo}
								alt="Chama"
								className="h-auto w-[120px] lg:hidden"
							/>
							<span className="hidden text-sm font-medium text-foreground lg:inline">
								Operação
							</span>
						</div>
						<span className="flex shrink-0 items-center gap-2 rounded-full bg-admin-teal px-3 py-2 text-[11px] text-admin-cream">
							<FlaskIcon
								aria-hidden="true"
								className="size-3.5 text-admin-cream"
							/>
							<span className="sm:hidden">Demo</span>
							<span className="hidden sm:inline">Dados de demonstração</span>
						</span>
					</header>
					<main
						id="admin-scroll"
						data-scroll-restoration-id="admin-scroll"
						className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
					>
						<div
							id="admin-content"
							tabIndex={-1}
							className="mx-auto max-w-[1560px] px-4 pb-6 pt-7 outline-none sm:px-8 lg:pt-8"
						>
							<ServiceNotice
								status={connection}
								isolated={!service.subscribe}
								onRestart={() => void service.renewSession?.().catch(() => {})}
							/>
							<Outlet />
							<footer className="mt-8 flex flex-wrap justify-between gap-3 py-4 text-xs text-muted-foreground">
								<span>Chama · Operação</span>
								<div className="flex gap-5">
									<span>Horários de Brasília</span>
									<Link className="underline underline-offset-4" to="/__demo">
										Demonstração local
									</Link>
								</div>
							</footer>
						</div>
					</main>
				</div>
			</div>
		</>
	);
}
export { AdminLayout };
