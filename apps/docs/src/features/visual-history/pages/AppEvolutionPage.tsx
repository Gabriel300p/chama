import { Link } from "@tanstack/react-router";
import { HistoryCapture } from "../components/HistoryCapture";
import { RevisionComparison } from "../components/RevisionComparison";
import { AdminHistory, HistoryRepository, StoreHistory } from "../content";
import type { AppHistory } from "../types";

function AppEvolutionPage({ history }: { history: AppHistory }) {
	return (
		<article
			className="mx-auto w-full max-w-275 text-foreground"
			data-visual-history
		>
			<header className="pb-10 pt-2">
				<p className="text-xs font-bold uppercase tracking-wider text-editorial">
					Experiência de uso · evolução visual
				</p>
				<h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
					Evolução {history.name === "Loja" ? "da Loja" : "do Admin"}
				</h1>
				<p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
					{history.description}
				</p>
				<div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
					<a
						href={history.appUrl}
						target="_blank"
						rel="noreferrer"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Abrir {history.name} atual ↗
					</a>
					<Link
						to="/apresentacao/primeira-versao"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Explorar a primeira versão →
					</Link>
				</div>
			</header>
			<section
				aria-labelledby="comparacao-title"
				className="border-y border-border py-8 sm:py-10"
			>
				<h2
					id="comparacao-title"
					className="font-display text-2xl font-semibold"
				>
					Veja o que mudou
				</h2>
				<p className="mb-6 mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
					Escolha dois registros para comparar. Cada captura preserva seu
					contexto e seus dados; nem todas mostram a mesma etapa da jornada.
					Amplie para examinar os detalhes.
				</p>
				<RevisionComparison revisions={history.revisions} />
			</section>
			<nav
				aria-label="Marcos da evolução"
				className="flex flex-wrap gap-2 py-6"
			>
				{history.revisions.map((revision, index) => (
					<a
						key={revision.id}
						href={`#${revision.id}`}
						className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<span className="text-editorial">0{index + 1}</span>
						{revision.title}
					</a>
				))}
			</nav>
			{history.revisions.map((revision, index) => (
				<section
					key={revision.id}
					id={revision.id}
					aria-labelledby={`${revision.id}-title`}
					className="scroll-mt-28 border-b border-border py-10 sm:py-14"
				>
					<p className="text-xs font-semibold text-editorial">
						0{index + 1} / {revision.date}
					</p>
					<h2
						id={`${revision.id}-title`}
						className="mb-6 mt-3 font-display text-2xl font-semibold leading-snug sm:text-3xl"
					>
						{revision.title}
					</h2>
					<div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
						<HistoryCapture
							image={revision.image}
							alt={revision.alt}
							title={`${history.name} · ${revision.title}`}
						/>
						<div className="grid gap-5">
							{[
								["O contexto", revision.context],
								["A mudança", revision.change],
								["O que observar", revision.reading],
							].map(([title, text]) => (
								<div key={title}>
									<h3 className="text-sm font-semibold">{title}</h3>
									<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
										{text}
									</p>
								</div>
							))}
							<details className="border-t border-border pt-2">
								<summary className="min-h-11 cursor-pointer py-3 text-xs font-semibold">
									Fonte deste registro
								</summary>
								<p className="break-words text-xs leading-relaxed text-muted-foreground">
									{revision.sourcePath}
								</p>
								<a
									href={`${HistoryRepository}/commit/${revision.commit}`}
									target="_blank"
									rel="noreferrer"
									className="mt-2 inline-flex min-h-11 items-center text-xs font-semibold text-brand-link underline underline-offset-4"
								>
									Ver commit · {revision.commit.slice(0, 7)} ↗
								</a>
							</details>
						</div>
					</div>
				</section>
			))}
			<footer className="py-8">
				<p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
					Esta é uma seleção de marcos preservados, não um registro de todas as
					tentativas. Mudanças visuais e verificações técnicas não comprovam
					melhora de usabilidade com usuários reais.
				</p>
				<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
					<Link
						to="/apresentacao"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Voltar ao case →
					</Link>
					<Link
						to={
							history.name === "Loja"
								? "/design/evolution/admin"
								: "/design/evolution/loja"
						}
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						{history.name === "Loja" ? "Evolução do Admin" : "Evolução da Loja"}{" "}
						→
					</Link>
					<Link
						to="/design/evolution/entregador"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Evolução do Entregador →
					</Link>
				</div>
			</footer>
		</article>
	);
}

export function StoreEvolutionPage() {
	return <AppEvolutionPage history={StoreHistory} />;
}
export function AdminEvolutionPage() {
	return <AppEvolutionPage history={AdminHistory} />;
}
