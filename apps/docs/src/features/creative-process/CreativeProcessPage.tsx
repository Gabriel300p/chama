import beforeLogo from "@chama/assets/brand/evolution/02-antes-colorido.svg";
import logo from "@chama/assets/logos/chama-horizontal-colorido.svg";
import symbol from "@chama/assets/logos/chama-simbolo-colorido.svg";
import { Link } from "@tanstack/react-router";
import { ContactJourney } from "../../shared/components/ContactJourney";
import { chapters } from "./content";
import { ProcessChapter } from "./ProcessChapter";
import { VersionComparison } from "./VersionComparison";

export function CreativeProcessPage() {
	return (
		<article
			className="mx-auto max-w-6xl text-foreground"
			data-creative-process
		>
			<header className="pb-12 pt-4 sm:pb-18">
				<p className="text-xs font-semibold uppercase tracking-widest text-editorial">
					Design / Processo criativo
				</p>
				<div className="mt-7 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
					<div>
						<h1 className="max-w-[12ch] font-display text-5xl font-brand-heading leading-[1.04] tracking-[-0.045em] text-editorial-foreground sm:text-7xl">
							Nada nasceu pronto.
						</h1>
						<p className="mt-7 max-w-2xl text-xl leading-relaxed">
							Como Gabriel transformou um pedido de retorno em produto,
							identidade e experiência.
						</p>
						<p className="mt-5 max-w-2xl text-base leading-[1.8] text-muted-foreground">
							O Chama ganhou forma entre propostas, escolhas e revisões. Este
							capítulo acompanha esse percurso: o problema que orientou as
							telas, as alternativas que ficaram pelo caminho e o cuidado
							necessário para levar a ideia até uma demonstração integrada.
						</p>
					</div>
					<div
						aria-hidden="true"
						className="relative flex aspect-square items-center justify-center rounded-full bg-editorial-surface p-14"
					>
						<img
							src={symbol}
							alt=""
							width="160"
							height="160"
							className="h-auto w-full"
						/>
						<span className="absolute bottom-6 text-xs font-medium tracking-widest text-editorial-muted">
							IDEIA → ESCOLHA → EXPERIÊNCIA
						</span>
					</div>
				</div>
				<p className="mt-8 text-xs leading-relaxed text-muted-foreground">
					Gabriel Andrade · desafio WeFit · registros de 12–17 de novembro de
					2026
					<br />
					Síntese editorial de registros disponíveis. Tempos de leitura, impacto
					e resultados com usuários não foram medidos.
				</p>
				<nav
					aria-label="Capítulos do processo criativo"
					className="mt-9 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-4"
				>
					{chapters.map((c, i) => (
						<a
							key={c.id}
							href={`#${c.id}`}
							className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
						>
							<span className="text-xs text-editorial">
								{String(i + 1).padStart(2, "0")}
							</span>
							{c.label}
						</a>
					))}
				</nav>
			</header>
			{chapters.map((chapter, i) => (
				<ProcessChapter key={chapter.id} chapter={chapter} number={i + 1}>
					{chapter.id === "exploracao" && <VersionComparison />}
					{chapter.id === "experiencia" && (
						<div className="mt-9">
							<ContactJourney />
						</div>
					)}
					{chapter.id === "identidade" && (
						<div className="mt-9 grid gap-4 sm:grid-cols-2">
							{[
								{ src: beforeLogo, label: "Antes do refinamento" },
								{ src: logo, label: "Assinatura refinada" },
							].map((item) => (
								<figure key={item.label} className="rounded-xl bg-white p-8">
									<img
										src={item.src}
										alt={`Assinatura Chama: ${item.label.toLowerCase()}`}
										width="320"
										height="110"
										loading="lazy"
										className="h-24 w-full object-contain"
									/>
									<figcaption className="mt-6 text-center text-sm text-[#334155]">
										{item.label}
									</figcaption>
								</figure>
							))}
						</div>
					)}
				</ProcessChapter>
			))}
			<footer className="border-t border-border py-10">
				<p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
					A história reúne evidências preservadas no projeto. Fotografias, cenas
					e bases de mockup criadas com IA são identificadas nos materiais de
					marca. As interfaces são capturas das versões documentadas. Este é um
					produto fictício; não houve pesquisa com usuários reais.
				</p>
				<div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
					<Link
						to="/product/journey"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Experimentar a jornada →
					</Link>
					<Link
						to="/product/traceability"
						className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
					>
						Consultar critérios e evidências →
					</Link>
				</div>
			</footer>
		</article>
	);
}
