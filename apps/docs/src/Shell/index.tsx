import { Brand, Button } from "@chama/ui";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Navigation } from "../navigation";
import { ThemeSwitch } from "../ThemeSwitch";

function Shell() {
	const path = useRouterState({ select: (state) => state.location.pathname });
	const [expanded, setExpanded] = useState(false);
	const main = useRef<HTMLElement>(null);
	const previous = useRef(path);
	useEffect(() => {
		document.title = `${Navigation.find((item) => item.path === path)?.label ?? "Página não encontrada"} · Chama`;
		if (previous.current !== path) {
			main.current?.focus();
			window.scrollTo(0, 0);
			previous.current = path;
		}
	}, [path]);
	return (
		<div className="docs-shell">
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			<header className="docs-topbar">
				<Link to="/" aria-label="Chama — início da documentação">
					<Brand />
				</Link>
				<span>Design System & Product Case</span>
				<span className="docs-version">Foundation v0.1</span>
				<ThemeSwitch />
				<Button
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
				>
					{Navigation.map((item) => (
						<div key={item.path}>
							<p>{item.group}</p>
							<Link
								to={item.path}
								aria-current={path === item.path ? "page" : undefined}
								onClick={() => setExpanded(false)}
							>
								{item.label}
							</Link>
						</div>
					))}
					<p className="docs-nav-note">
						Código real.
						<br />
						Decisões rastreáveis.
						<br />
						Evolução incremental.
					</p>
				</nav>
				<main id="content" tabIndex={-1} ref={main}>
					<Outlet />
					<footer className="docs-footer">
						Chama · WeFind / desafio WeFit
						<span>Documentação da versão Nx · marca provisória</span>
					</footer>
				</main>
			</div>
		</div>
	);
}
export { Shell };
