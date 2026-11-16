import { Modal } from "@chama/ui";
import { CaretDownIcon } from "@phosphor-icons/react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { BacklogGroups } from "../content/backlog";
import { BacklogHighlights } from "../content/backlog-highlights";
import { BacklogCard } from "./BacklogCard";
import { BacklogDetails } from "./BacklogDetails";
import { BacklogEntry } from "./BacklogEntry";

const Items = BacklogGroups.flatMap((group) => group.items);

function BacklogPage() {
	const hash = useLocation({ select: (location) => location.hash });
	const navigate = useNavigate();
	const selected = Items.find(
		(item) => item.id.toLowerCase() === hash.toLowerCase(),
	);
	function openItem(id: string) {
		void navigate({
			to: "/product/backlog",
			hash: id.toLowerCase(),
			hashScrollIntoView: false,
			resetScroll: false,
		});
	}
	return (
		<div className="mx-auto w-full max-w-7xl text-foreground">
			<header id="leitura" className="mb-8 scroll-mt-24 lg:mb-10">
				<p className="text-xs font-medium uppercase tracking-widest text-brand-link">
					Evoluções em exploração
				</p>
				<h1 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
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
						onOpen={openItem}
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
						open={index === 0}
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
								<BacklogEntry key={item.id} item={item} onOpen={openItem} />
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
					As fichas preservam contexto, dependências e perguntas em aberto. Nos
					apps atuais, o entregador ainda confirma a conversa; confirmação
					bilateral e chat continuam como evoluções futuras.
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
						Consultar entrega atual
					</Link>
					<Link
						className="text-brand-link underline underline-offset-4"
						to="/product/decisions"
					>
						Entender as decisões
					</Link>
				</p>
			</footer>
			{selected && (
				<Modal
					open
					onOpenChange={(value) => {
						if (!value)
							void navigate({
								to: "/product/backlog",
								hash: "",
								replace: true,
								hashScrollIntoView: false,
								resetScroll: false,
							});
					}}
					title={selected.title}
					description="Ficha de produto · contexto e próximos pontos a definir."
					restoreFocus={() => {
						const trigger = document.querySelector<HTMLElement>(
							`[data-backlog-open="${selected.id}"]`,
						);
						const group = trigger?.closest("details");
						if (group && !group.open) group.querySelector("summary")?.focus();
						else trigger?.focus({ preventScroll: true });
					}}
				>
					<BacklogDetails item={selected} />
				</Modal>
			)}
		</div>
	);
}

export { BacklogPage };
