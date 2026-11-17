import { Button } from "@chama/ui/button";
import { ListIcon } from "@phosphor-icons/react";
import { Outlet, useRouter, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { OpeningBrand } from "../BrandMotion/OpeningBrand";
import { BACKLOG_PATH, isBacklogPath } from "../content/backlog-routes";
import { NavGroup } from "../NavGroup";
import {
	initialNavigationExpansion,
	navigationExpansion,
} from "../NavGroup/expansion";
import { NavPageLink } from "../NavGroup/NavPageLink";
import { MenuGroups } from "../navigation";
import { PageTransition } from "../PageTransition";
import { readingContext } from "../reading-context";
import { SidebarLanding } from "../SidebarLanding";
import { CentralSearch } from "../search";
import { useSearchNavigation } from "../search/useSearchNavigation";
import { ThemeSwitch } from "../ThemeSwitch";
import { Breadcrumbs } from "./Breadcrumbs";
import { ReadingPagination } from "./ReadingPagination";

function Shell() {
	const router = useRouter();
	const path = useRouterState({
		select: (state) => (state.resolvedLocation ?? state.location).pathname,
	});
	const [expanded, setExpanded] = useState(false);
	const [navigation, dispatchNavigation] = useReducer(
		navigationExpansion,
		path,
		initialNavigationExpansion,
	);
	const main = useRef<HTMLElement>(null);
	const navigationElement = useRef<HTMLElement>(null);
	const menu = useRef<HTMLButtonElement>(null);
	const previous = useRef(path);
	const revealSearch = useCallback((destination: string) => {
		dispatchNavigation({ type: "reveal", path: destination });
		setExpanded(false);
	}, []);
	const search = useSearchNavigation(path, main, revealSearch);
	const context = readingContext(path);
	const { current, detail } = context;
	const menuPath = detail ? BACKLOG_PATH : path;
	const revealSelection = useCallback((panelId?: string) => {
		const element = navigationElement.current;
		const selected = element?.querySelector<HTMLElement>(
			'a[aria-current="page"]',
		);
		if (!element || !selected || selected.closest("[inert]")) return;
		if (panelId && !document.getElementById(panelId)?.contains(selected))
			return;
		const frame = element.getBoundingClientRect();
		if (frame.height === 0) return;
		const item = selected.getBoundingClientRect();
		const above = item.top - frame.top - 8;
		const below = item.bottom - frame.bottom + 8;
		if (above < 0) element.scrollTop += above;
		else if (below > 0) element.scrollTop += below;
	}, []);
	useEffect(() => {
		const media = window.matchMedia("(width <= 760px)");
		const resize = () => {
			if (!media.matches) setExpanded(false);
		};
		media.addEventListener("change", resize);
		return () => media.removeEventListener("change", resize);
	}, []);
	useEffect(() => {
		const element = navigationElement.current;
		if (!expanded && element?.getClientRects().length === 0) return;
		const selected = element?.querySelector('a[aria-current="page"]');
		if (selected?.getAttribute("href") !== menuPath) return;
		const frame = requestAnimationFrame(() => revealSelection());
		return () => cancelAnimationFrame(frame);
	}, [menuPath, expanded, revealSelection]);
	useEffect(
		() =>
			router.subscribe(
				"onResolved",
				({ fromLocation, toLocation, pathChanged }) => {
					if (!fromLocation || !pathChanged) return;
					dispatchNavigation({ type: "navigate", path: toLocation.pathname });
					setExpanded(false);
				},
			),
		[router],
	);
	useEffect(() => {
		document.title = `${current?.label ?? "Página não encontrada"} · Central do Produto`;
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
			<header className="docs-topbar sticky top-0 z-40 flex h-20 items-center gap-1 border-b border-border bg-card px-3 sm:gap-3 sm:px-6 xl:gap-6 xl:px-8">
				<OpeningBrand />
				<span className="hidden text-sm min-[1300px]:inline">
					Produto, design e engenharia
				</span>
				<span className="ml-auto hidden text-xs text-muted-foreground min-[900px]:inline">
					Central do Produto
				</span>
				<div className="ml-auto flex items-center gap-1 min-[900px]:ml-0 sm:gap-2">
					<CentralSearch
						onSelect={(target) => {
							void search.select(target);
						}}
					/>
					<ThemeSwitch />
					<Button
						type="button"
						ref={menu}
						className="docs-menu hidden min-h-12 min-w-12 shrink-0 px-0 docs-mobile:inline-flex"
						aria-label="Menu"
						variant="outline"
						aria-expanded={expanded}
						aria-controls="docs-navigation"
						onClick={() => setExpanded(!expanded)}
						onKeyDown={(event) => {
							if (event.key === "Escape" && expanded) setExpanded(false);
						}}
					>
						<ListIcon size={22} aria-hidden="true" />
					</Button>
				</div>
			</header>
			<div className="docs-layout">
				<nav
					ref={navigationElement}
					id="docs-navigation"
					className="docs-nav sticky top-20 flex h-[calc(100dvh-80px)] max-h-[calc(100dvh-80px)] flex-col self-start overflow-y-auto border-r border-border px-3 py-6 docs-mobile:fixed docs-mobile:inset-x-0 docs-mobile:top-20 docs-mobile:z-30 docs-mobile:hidden docs-mobile:overscroll-contain docs-mobile:border-b docs-mobile:border-r-0 docs-mobile:p-5 docs-mobile:data-[open=true]:block"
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
							openIds={navigation.open}
							onReveal={revealSelection}
							onToggle={(id) => dispatchNavigation({ type: "toggle", id })}
							path={menuPath}
							onNavigate={() => setExpanded(false)}
						/>
					))}
					<footer className="mt-auto shrink-0 border-t border-border pt-4">
						<SidebarLanding onNavigate={() => setExpanded(false)} />
					</footer>
				</nav>
				<main id="content" tabIndex={-1} ref={main} inert={expanded}>
					{search.error && (
						<p role="alert" className="mb-4 text-sm text-foreground">
							Não foi possível abrir o resultado. Abra a pesquisa e tente
							novamente.
						</p>
					)}
					<Breadcrumbs {...context} />
					<PageTransition routeKey={path} onReady={search.onReady}>
						<Outlet />
					</PageTransition>
					<ReadingPagination {...context} />
					<footer className="docs-footer">
						Chama · WeFind / desafio WeFit
						<span>Produto, design e engenharia · documentação versionada</span>
					</footer>
				</main>
			</div>
		</div>
	);
}
export { Shell };
