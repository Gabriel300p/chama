import { Button } from "@chama/ui";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { OpeningBrand } from "../BrandMotion/OpeningBrand";
import { NavGroup } from "../NavGroup";
import { Groups, PageNavigation, ReadingOrder } from "../navigation";
import { PageTransition } from "../PageTransition";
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
	const before = ReadingOrder[position - 1];
	const after = position >= 0 ? ReadingOrder[position + 1] : undefined;
	useEffect(() => {
		document.title = `${current?.label ?? "Página não encontrada"} · Chama`;
		if (previous.current !== path) {
			main.current?.focus();
			window.scrollTo(0, 0);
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
				>
					Menu
				</Button>
			</header>
			<div className="docs-layout">
				<nav
					id="docs-navigation"
					className="docs-nav"
					aria-label="Documentação"
					data-open={expanded}
					onKeyDown={(event) => {
						if (event.key === "Escape" && expanded) {
							setExpanded(false);
							menu.current?.focus();
						}
					}}
				>
					<Link
						className="docs-nav-home transition-colors duration-160 ease-action motion-reduce:transition-none"
						to="/"
						aria-current={path === "/" ? "page" : undefined}
						onClick={() => setExpanded(false)}
					>
						Visão geral do Chama
					</Link>
					<Link
						className="docs-nav-present transition-colors duration-160 ease-action motion-reduce:transition-none"
						to="/apresentacao"
						onClick={() => setExpanded(false)}
					>
						<span>Apresentar o case</span>
						<span aria-hidden="true">↗</span>
					</Link>
					<p className="docs-nav-caption">Explorar documentação</p>
					{Groups.map((group) => (
						<NavGroup
							key={`${group}-${current?.group}`}
							group={group}
							path={path}
							activeGroup={current?.group ?? ""}
							onNavigate={() => setExpanded(false)}
						/>
					))}
				</nav>
				<main id="content" tabIndex={-1} ref={main}>
					{current && path !== "/" && (
						<nav className="docs-breadcrumbs" aria-label="Localização">
							<Link to="/">Chama</Link>
							<span aria-hidden="true">/</span>
							<span>{current.group}</span>
							<span aria-hidden="true">/</span>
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
