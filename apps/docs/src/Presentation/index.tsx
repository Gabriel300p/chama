import { Brand } from "@chama/ui";
import { Link, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect } from "react";
import { PresentationSteps } from "../content/presentation";
import { PageTransition } from "../PageTransition";
import { ThemeSwitch } from "../ThemeSwitch";
import { PresentationNavigation } from "./Navigation";
import { Construction } from "./steps/Construction";
import { Decisions } from "./steps/Decisions";
import { Evidence } from "./steps/Evidence";
import { Identity } from "./steps/Identity";
import { Problem } from "./steps/Problem";
import { Solution } from "./steps/Solution";
import "./styles.css";

const StepComponents = [
	Problem,
	Decisions,
	Solution,
	Identity,
	Construction,
	Evidence,
];

function Presentation() {
	const path = useRouterState({
		select: (state) => (state.resolvedLocation ?? state.location).pathname,
	});
	const position = Math.max(
		0,
		PresentationSteps.findIndex(
			(step) => path === `/apresentacao/${step.slug}`,
		),
	);
	const step = PresentationSteps[position];
	const before = PresentationSteps[position - 1];
	const after = PresentationSteps[position + 1];
	const Content = StepComponents[position];
	const focusHeading = useCallback((heading: HTMLHeadingElement | null) => {
		heading?.focus({ preventScroll: true });
	}, []);
	useEffect(() => {
		document.title = `${step.label} · Apresentação Chama`;
		window.scrollTo(0, 0);
	}, [step]);
	return (
		<div className="presentation">
			<a className="skip-link" href="#presentation-content">
				Pular para conteúdo
			</a>
			<header className="presentation-topbar">
				<Brand variant="approved" />
				<Link
					className="transition-colors duration-160 ease-action motion-reduce:transition-none"
					to="/"
				>
					Voltar à Central
				</Link>
				<span>Case WeFit / Gabriel</span>
				<ThemeSwitch />
			</header>
			<PresentationNavigation position={position} />
			<main id="presentation-content">
				<PageTransition routeKey={path}>
					<header className="presentation-heading">
						<p className="docs-eyebrow">
							<span>
								0{position + 1} / 06 — {step.label}
							</span>
							<span>Tempo sugerido: {step.time} · roteiro de 12 min</span>
						</p>
						<h1 ref={focusHeading} tabIndex={-1}>
							{step.title}
						</h1>
						<p>{step.summary}</p>
					</header>
					<Content />
					<nav
						className="presentation-pagination"
						aria-label="Continuar apresentação"
					>
						{before ? (
							<Link
								className="transition-colors duration-160 ease-action motion-reduce:transition-none"
								to={`/apresentacao/${before.slug}`}
							>
								<span>← Anterior</span>
								<strong>{before.label}</strong>
							</Link>
						) : (
							<Link
								className="transition-colors duration-160 ease-action motion-reduce:transition-none"
								to="/"
							>
								<span>← Central do Produto</span>
								<strong>Explorar o case</strong>
							</Link>
						)}
						<p>Etapa {position + 1} de 6</p>
						{after ? (
							<Link
								className="transition-colors duration-160 ease-action motion-reduce:transition-none"
								to={`/apresentacao/${after.slug}`}
							>
								<span>Próxima →</span>
								<strong>{after.label}</strong>
							</Link>
						) : (
							<Link
								className="transition-colors duration-160 ease-action motion-reduce:transition-none"
								to="/product/delivery"
							>
								<span>Continuar explorando →</span>
								<strong>Entrega e evidências</strong>
							</Link>
						)}
					</nav>
				</PageTransition>
			</main>
			<footer className="presentation-footer">
				<span>Chama / Desafio de Engenharia de Produto · WeFit</span>
				<Link
					className="transition-colors duration-160 ease-action motion-reduce:transition-none"
					to="/engineering/process"
				>
					Processo e fontes
				</Link>
			</footer>
		</div>
	);
}
export { Presentation };
