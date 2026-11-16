import { Button } from "@chama/ui";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { OpeningBrand } from "../BrandMotion/OpeningBrand";
import {
	BACKLOG_PATH,
	BacklogRoutes,
	backlogHref,
	backlogRouteAt,
	isBacklogPath,
} from "../content/backlog-routes";
import { NavGroup } from "../NavGroup";
import { NavPageLink } from "../NavGroup/NavPageLink";
import { Groups, PageNavigation, ReadingOrder } from "../navigation";
import { PageTransition } from "../PageTransition";
import { SidebarLanding } from "../SidebarLanding";
import { ThemeSwitch } from "../ThemeSwitch";

function Shell() {
	const path = useRouterState({
		select: (state) => (state.resolvedLocation ?? state.location).pathname,
	});
	const [expanded, setExpanded] = useState(false);
	const main = useRef<HTMLElement>(null);
	const menu = useRef<HTMLButtonElement>(null);
	const previous = useRef(path);
	const current = PageNavigation.find((item) => item.path === path);
	const position = ReadingOrder.findIndex((item) => item.path === path);
	const detail = backlogRouteAt(path);
	const detailPosition = BacklogRoutes.findIndex(
		(item) => item.id === detail?.id,
	);
	const parent = { path: BACKLOG_PATH, label: "Backlog e evoluções" };
	const previousDetail = BacklogRoutes[detailPosition - 1];
	const nextDetail = BacklogRoutes[detailPosition + 1];
	const before = detail
		? previousDetail
			? { path: backlogHref(previousDetail.id), label: previousDetail.label }
			: parent
		: ReadingOrder[position - 1];
	const after = detail
		? nextDetail
			? { path: backlogHref(nextDetail.id), label: nextDetail.label }
			: parent
		: position >= 0
			? ReadingOrder[position + 1]
			: undefined;
	useEffect(() => {
		document.title = `${current?.label ?? "Página não encontrada"} · Chama`;
		if (previous.current !== path) {
			main.current?.focus({ preventScroll: isBacklogPath(path) });
			if (!isBacklogPath(path)) window.scrollTo(0, 0);
			previous.current = path;
		}
	}, [path, current?.label]);
	return (
		<div className="docs-shell">
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			<header className="docs-topbar">
				<OpeningBrand />
				<span>Produto, design e engenharia</span>
				<span className="docs-version">Central do produto</span>
				<ThemeSwitch />
				<Button
					type="button"
					ref={menu}
					className="docs-menu"
					variant="outline"
					aria-expanded={expanded}
					aria-controls="docs-navigation"
					onClick={() => setExpanded(!expanded)}
					onKeyDown={(event) => {
						if (event.key === "Escape" && expanded) setExpanded(false);
					}}
				>
					Menu
				</Button>
			</header>
			<div className="docs-layout">
				<nav
					id="docs-navigation"
					className="docs-nav min-[761px]:flex min-[761px]:flex-col"
					aria-label="Documentação"
					data-open={expanded}
					onKeyDown={(event) => {
						if (event.key === "Escape" && expanded) {
							setExpanded(false);
							menu.current?.focus();
						}
					}}
				>
					<NavPageLink
						path="/"
						label="Visão geral do Chama"
						active={path === "/"}
						home
						onNavigate={() => setExpanded(false)}
					/>
					<p className="docs-nav-caption shrink-0">Explorar documentação</p>
					{Groups.map((group) => (
						<NavGroup
							key={group}
							group={group}
							path={detail ? BACKLOG_PATH : path}
							activeGroup={current?.group ?? ""}
							onNavigate={() => setExpanded(false)}
						/>
					))}
					<footer className="mt-auto shrink-0 border-t border-border pt-4">
						<SidebarLanding onNavigate={() => setExpanded(false)} />
					</footer>
				</nav>
				<main id="content" tabIndex={-1} ref={main}>
					{current && path !== "/" && (
						<nav className="docs-breadcrumbs" aria-label="Localização">
							<Link to="/">Chama</Link>
							<span aria-hidden="true">/</span>
							<span>{current.group}</span>
							<span aria-hidden="true">/</span>
							{current.section && (
								<>
									<span>{current.section}</span>
									<span aria-hidden="true">/</span>
								</>
							)}
							{detail && (
								<>
									<Link to={BACKLOG_PATH}>Backlog e evoluções</Link>
									<span aria-hidden="true">/</span>
								</>
							)}
							<span aria-current="page">{current.label}</span>
						</nav>
					)}
					<PageTransition routeKey={path}>
						<Outlet />
					</PageTransition>
					{current && (
						<nav className="docs-pagination" aria-label="Continuar leitura">
							{before ? (
								<Link
									className="transition-colors duration-160 ease-action motion-reduce:transition-none"
									to={before.path}
								>
									<span>← Anterior</span>
									<strong>{before.label}</strong>
								</Link>
							) : (
								<span />
							)}
							{after && (
								<Link
									className="transition-colors duration-160 ease-action motion-reduce:transition-none"
									to={after.path}
								>
									<span>Próximo →</span>
									<strong>{after.label}</strong>
								</Link>
							)}
						</nav>
					)}
					<footer className="docs-footer">
						Chama · WeFind / desafio WeFit
						<span>Case, padrões e implementação · documentação versionada</span>
					</footer>
				</main>
			</div>
		</div>
	);
}
export { Shell };
