import { ArrowRightIcon } from "@phosphor-icons/react";
import { AppIllustration } from "../../../shared/components/AppCards/illustrations/AppIllustration";
import { ProductApps } from "../../../shared/content/product-apps";

export function PresentationHero() {
	return (
		<header className="pb-10 pt-2 sm:pb-14">
			<p className="text-xs font-semibold text-editorial">
				Gabriel Andrade / Engenharia de Produto / Case WeFit
			</p>
			<div className="mt-7 grid items-center gap-10 xl:grid-cols-[1.05fr_0.95fr]">
				<div>
					<h1 className="font-display text-[clamp(2.5rem,4.8vw,4.5rem)] font-medium leading-[1.04] tracking-tight text-editorial-foreground">
						Chama.
						<br />
						Da demanda ao produto.
					</h1>
					<p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
						Como organizei um problema de negócio, conduzi a construção com IA e
						refinei uma experiência que conecta Loja, Entregador e Operação.
					</p>
					<div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
						<a
							href="#comeco"
							className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-editorial-soft px-5 py-3 text-sm font-semibold text-editorial focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
						>
							Conhecer o percurso <ArrowRightIcon aria-hidden="true" />
						</a>
						<a
							href="#produto"
							className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
						>
							Explorar o produto ↓
						</a>
					</div>
				</div>
				<div className="rounded-3xl bg-card p-5 sm:p-7">
					<p className="text-xs font-semibold text-muted-foreground">
						Do balcão à rua. Da conversa ao acompanhamento.
					</p>
					<div className="mt-7 grid grid-cols-3 gap-3">
						{ProductApps.map((app) => (
							<div key={app.key} className="min-w-0 text-center">
								<div aria-hidden="true" className="aspect-square w-full">
									<AppIllustration app={app.key} />
								</div>
								<p className="mt-4 font-display text-sm font-semibold sm:text-lg">
									{app.key === "admin" ? "Operação" : app.name}
								</p>
							</div>
						))}
					</div>
					<p className="mt-7 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
						Produto fictício para o teste prático da WeFit. Protótipo funcional,
						documentação, marca e decisões reunidos no mesmo projeto.
					</p>
				</div>
			</div>
			<div className="mt-10 grid gap-6 border-t border-border pt-7 sm:grid-cols-3">
				{[
					[
						"Estruturei o problema",
						"Briefing, requisitos, regras e critérios de aceite antes da primeira implementação.",
					],
					[
						"Conduzi a construção",
						"Referências, recorte do MVP, integração dos apps e revisão do trabalho com IA.",
					],
					[
						"Refinei as decisões",
						"Significado de atendimento, papel da Loja e hierarquia da experiência.",
					],
				].map(([title, text]) => (
					<div key={title}>
						<p className="font-semibold">{title}</p>
						<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
							{text}
						</p>
					</div>
				))}
			</div>
		</header>
	);
}
