import { CaretDownIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "@tanstack/react-router";
import { BacklogGroups } from "../../../shared/content/backlog";
import { BacklogHighlights } from "../../../shared/content/backlog-highlights";
import { BacklogCard } from "./BacklogCard";
import { BacklogContainer } from "./BacklogContainer";
import { BacklogEntry } from "./BacklogEntry";
import { backlogView, rememberBacklogView } from "./return-state";
import { useBacklogReturn } from "./useBacklogReturn";

function BacklogPage() {
	useBacklogReturn();
	const galleryKey = useLocation({
		select: (location) => location.state.__TSR_key,
	});
	const remember = (id: string) => rememberBacklogView(id, galleryKey);
	return (
		<BacklogContainer>
			<header id="leitura" className="mb-8 scroll-mt-24 lg:mb-10">
				<p className="text-xs font-medium uppercase tracking-widest text-editorial">
					Evoluções em exploração
				</p>
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display text-editorial-foreground mt-4 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
					O próximo capítulo do Chama.
				</h1>
				<div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
					<p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
						Mais apoio, confiança e contexto em cada conversa.
					</p>
					<p className="text-xs text-muted-foreground">
						Conceitos futuros · sem prazo ou ordem de prioridade
					</p>
				</div>
			</header>
			<section
				id="experiencia"
				aria-label="Evoluções da experiência"
				className="grid scroll-mt-24 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
			>
				{BacklogHighlights.map((highlight) => (
					<BacklogCard
						key={highlight.id}
						highlight={highlight}
						onNavigate={remember}
					/>
				))}
			</section>
			<p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
				As miniinterfaces ilustram possibilidades de evolução. O destaque visual
				do chat não indica prioridade de construção.
			</p>
			<div className="mt-12 border-t border-border pt-8">
				{BacklogGroups.slice(1).map((group, index) => (
					<details
						id={group.id}
						key={group.id}
						data-backlog-group
						open={
							backlogView.groups
								? backlogView.groups.includes(group.id)
								: index === 0
						}
						className="group mb-4 scroll-mt-24"
					>
						<summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-3 py-4 font-display text-xl font-medium transition-colors duration-200 hover:bg-secondary motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
							<span>{group.title}</span>
							<span className="flex shrink-0 items-center gap-3 font-sans text-xs text-muted-foreground">
								{group.items.length}{" "}
								{group.items.length === 1 ? "item" : "itens"}
								<CaretDownIcon
									size={16}
									aria-hidden="true"
									className="transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
								/>
							</span>
						</summary>
						<p className="px-3 pb-2 text-sm leading-relaxed text-muted-foreground">
							{group.description}
						</p>
						<ul className="grid gap-x-6 md:grid-cols-2">
							{group.items.map((item) => (
								<BacklogEntry key={item.id} item={item} onNavigate={remember} />
							))}
						</ul>
					</details>
				))}
			</div>
			<footer
				id="limites"
				className="mt-8 scroll-mt-24 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground"
			>
				<p>
					As fichas preservam contexto, dependências e perguntas em aberto. B11
					revisado mantém o deslize direto e atribui a decisão final à Loja, com
					prazos e histórico. A situação da entrega está na ficha. B09 preserva
					o antecedente histórico; chat continua em exploração.
				</p>
				<p className="mt-3">
					Mapas, rastreamento, cálculo de rotas e avaliações continuam fora do
					recorte do protótipo.
				</p>
				<p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
					<Link
						className="text-brand-link underline underline-offset-4"
						to="/product/delivery"
					>
						Consultar versão atual
					</Link>
					<Link
						className="text-brand-link underline underline-offset-4"
						to="/product/decisions"
					>
						Entender as decisões
					</Link>
				</p>
			</footer>
		</BacklogContainer>
	);
}

export { BacklogPage };
