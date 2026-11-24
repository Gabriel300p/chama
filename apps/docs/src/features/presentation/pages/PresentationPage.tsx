import {
	ArrowLeftIcon,
	ArrowRightIcon,
	ArrowUpRightIcon,
} from "@phosphor-icons/react";
import { Link, useLocation } from "@tanstack/react-router";
import { useRef } from "react";
import { PresentationPanels } from "../components/PresentationPanels";
import { PresentationStages } from "../content";

export function PresentationPage() {
	const hash = useLocation({ select: (location) => location.hash });
	const index = Math.max(
		0,
		PresentationStages.findIndex((stage) => stage.id === hash),
	);
	const active = PresentationStages[index];
	const previous = PresentationStages[index - 1];
	const next = PresentationStages[index + 1];
	const navigation = useRef<HTMLElement>(null);
	function showStage() {
		navigation.current?.scrollIntoView({ block: "start", behavior: "instant" });
	}
	return (
		<div className="mx-auto w-full max-w-275 text-foreground" data-presentation>
			<header className="mb-7 flex flex-wrap items-end justify-between gap-5">
				<div>
					<p className="mb-2 text-xs font-semibold text-editorial">
						Gabriel Andrade / Engenharia de Produto / Case WeFit
					</p>
					<h1 className="font-display text-2xl font-medium leading-tight tracking-tight text-editorial-foreground sm:text-3xl">
						Chama, da demanda ao produto.
					</h1>
				</div>
				<span className="rounded-full bg-editorial-soft px-3 py-2 text-xs font-semibold text-editorial">
					Produto fictício · Construído com IA
				</span>
			</header>
			<nav
				ref={navigation}
				aria-label="Etapas da apresentação"
				className="scroll-mt-24 border-y border-border"
			>
				<ol className="grid grid-cols-2 gap-1 py-2 sm:grid-cols-4">
					{PresentationStages.map((stage, position) => (
						<li key={stage.id}>
							<Link
								to="/apresentacao"
								hash={stage.id}
								activeOptions={{ exact: true, includeHash: true }}
								resetScroll={false}
								hashScrollIntoView={false}
								onClick={showStage}
								aria-current={stage.id === active.id ? "page" : undefined}
								className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=page]:bg-editorial-soft aria-[current=page]:font-semibold aria-[current=page]:text-editorial motion-reduce:transition-none"
							>
								<span className="text-xs tabular-nums">0{position + 1}</span>
								<span>{stage.label}</span>
							</Link>
						</li>
					))}
				</ol>
			</nav>
			<PresentationPanels active={active.id} />
			<footer className="border-t border-border pt-5">
				<div className="flex flex-wrap items-center justify-between gap-4">
					{previous ? (
						<Link
							to="/apresentacao"
							hash={previous.id}
							activeOptions={{ exact: true, includeHash: true }}
							resetScroll={false}
							hashScrollIntoView={false}
							onClick={showStage}
							className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-brand-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							<ArrowLeftIcon aria-hidden="true" /> Anterior
						</Link>
					) : (
						<span className="text-xs text-muted-foreground">
							Uma demanda. Um percurso de decisões.
						</span>
					)}
					<output
						aria-live="polite"
						className="text-xs tabular-nums text-muted-foreground"
					>
						{index + 1} de {PresentationStages.length}
					</output>
					<Link
						to="/apresentacao"
						hash={next?.id ?? PresentationStages[0].id}
						activeOptions={{ exact: true, includeHash: true }}
						resetScroll={false}
						hashScrollIntoView={false}
						onClick={showStage}
						className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-editorial-soft px-5 py-3 text-sm font-semibold text-editorial transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
					>
						{next ? "Próxima etapa" : "Voltar ao início"}{" "}
						<ArrowRightIcon aria-hidden="true" />
					</Link>
				</div>
				<div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 border-t border-border pt-4 text-xs">
					<Link
						to="/apresentacao/processo"
						className="inline-flex min-h-11 items-center gap-1 text-brand-link underline underline-offset-4"
					>
						Processo e evidências{" "}
						<ArrowUpRightIcon aria-hidden="true" size={14} />
					</Link>
					<Link
						to="/preparacao-wefit"
						className="inline-flex min-h-11 items-center gap-1 text-muted-foreground underline underline-offset-4"
					>
						Preparação da entrevista{" "}
						<ArrowUpRightIcon aria-hidden="true" size={14} />
					</Link>
				</div>
			</footer>
		</div>
	);
}
