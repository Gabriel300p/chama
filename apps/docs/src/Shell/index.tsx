import { Button } from "@chama/ui/button";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { OpeningBrand } from "../BrandMotion/OpeningBrand";
import { BACKLOG_PATH, isBacklogPath } from "../content/backlog-routes";
import { NavGroup } from "../NavGroup";
import { NavPageLink } from "../NavGroup/NavPageLink";
import { MenuGroups } from "../navigation";
import { PageTransition } from "../PageTransition";
import { readingContext } from "../reading-context";
import { SidebarLanding } from "../SidebarLanding";
import { ThemeSwitch } from "../ThemeSwitch";
import { Breadcrumbs } from "./Breadcrumbs";
import { ReadingPagination } from "./ReadingPagination";

function Shell() {
	const path = useRouterState({
		select: (state) => (state.resolvedLocation ?? state.location).pathname,
	});
	const [expanded, setExpanded] = useState(false);
	const main = useRef<HTMLElement>(null);
	const menu = useRef<HTMLButtonElement>(null);
	const previous = useRef(path);
	const context = readingContext(path);
	const { current, detail } = context;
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
					className="docs-nav sticky top-20 flex h-[calc(100dvh-80px)] max-h-[calc(100dvh-80px)] flex-col self-start overflow-y-auto border-r border-border px-3 py-6 max-[760px]:static max-[760px]:hidden max-[760px]:h-auto max-[760px]:border-b max-[760px]:border-r-0 max-[760px]:p-5 max-[760px]:data-[open=true]:block"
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
					<p className="docs-nav-caption shrink-0 px-3.5 pb-4 text-[10px] uppercase tracking-[0.09em] text-muted-foreground">
						Explorar documentação
					</p>
					{MenuGroups.map((group) => (
						<NavGroup
							key={group.id}
							group={group}
							path={detail ? BACKLOG_PATH : path}
							onNavigate={() => setExpanded(false)}
						/>
					))}
					<footer className="mt-auto shrink-0 border-t border-border pt-4">
						<SidebarLanding onNavigate={() => setExpanded(false)} />
					</footer>
				</nav>
				<main id="content" tabIndex={-1} ref={main}>
					<Breadcrumbs {...context} />
					<PageTransition routeKey={path}>
						<Outlet />
					</PageTransition>
					<ReadingPagination {...context} />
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
