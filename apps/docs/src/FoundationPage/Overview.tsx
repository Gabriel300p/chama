import {
	ArrowRight,
	ChatCircleDots,
	CheckCircle,
	Clock,
	Phone,
	Storefront,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { PaletteBoard } from "./PaletteBoard";

export function FoundationsOverview() {
	return (
		<FoundationLayout
			title="Uma linguagem. Três experiências."
			description="Cor, letra, espaço e movimento trabalham juntos para aproximar quem precisa conversar. Conheça as escolhas que dão forma ao Chama."
			sections={[
				{ id: "linguagem", label: "A linguagem" },
				{ id: "explorar", label: "Os fundamentos" },
				{ id: "produto", label: "No produto" },
			]}
		>
			<FoundationBoard
				id="linguagem"
				number="01"
				title="A marca ganha vida na interface."
				description="Laranja traz energia. Teal, creme e sálvia dão apoio. A tipografia combina personalidade nos títulos e clareza na informação."
			>
				<PaletteBoard />
			</FoundationBoard>
			<FoundationBoard
				id="explorar"
				number="02"
				title="Cada escolha tem um papel."
				description="Explore as pranchas para entender o que muda na leitura, no espaço e na resposta da interface."
			>
				<div className="divide-y divide-border border-y border-border">
					<Link
						to="/foundations/colors"
						className="group grid min-h-36 gap-5 py-6 sm:grid-cols-2 sm:items-center sm:gap-10"
					>
						<div>
							<span className="text-xs text-muted-foreground">01 / Cor</span>
							<p className="mt-2 font-display text-2xl">
								Presença e significado.
							</p>
						</div>
						<div className="flex items-center gap-5">
							<div
								className="flex h-16 flex-1 overflow-hidden rounded-lg"
								aria-hidden="true"
							>
								<span className="flex-2 bg-identity-orange" />
								<span className="flex-1 bg-identity-teal" />
								<span className="flex-1 bg-identity-cream" />
								<span className="flex-1 bg-identity-sage" />
							</div>
							<ArrowRight
								className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</div>
					</Link>
					<Link
						to="/foundations/typography"
						className="group grid min-h-36 gap-5 py-6 sm:grid-cols-2 sm:items-center sm:gap-10"
					>
						<div>
							<span className="text-xs text-muted-foreground">
								02 / Tipografia
							</span>
							<p className="mt-2 font-display text-2xl">
								Personalidade e clareza.
							</p>
						</div>
						<div className="flex items-center justify-between gap-5">
							<span className="font-display text-5xl tracking-tight">
								Aa<span className="ml-6 font-sans text-3xl">Aa</span>
							</span>
							<ArrowRight
								className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</div>
					</Link>
					<Link
						to="/foundations/layout"
						className="group grid min-h-36 gap-5 py-6 sm:grid-cols-2 sm:items-center sm:gap-10"
					>
						<div>
							<span className="text-xs text-muted-foreground">
								03 / Composição
							</span>
							<p className="mt-2 font-display text-2xl">
								Espaço para entender.
							</p>
						</div>
						<div className="flex items-center gap-5">
							<div
								className="grid h-20 flex-1 grid-cols-3 gap-2 rounded-xl bg-secondary p-3"
								aria-hidden="true"
							>
								<span className="col-span-2 rounded-md bg-card" />
								<span className="rounded-md bg-identity-sage" />
							</div>
							<ArrowRight
								className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</div>
					</Link>
					<Link
						to="/foundations/iconography"
						className="group grid min-h-36 gap-5 py-6 sm:grid-cols-2 sm:items-center sm:gap-10"
					>
						<div>
							<span className="text-xs text-muted-foreground">
								04 / Iconografia
							</span>
							<p className="mt-2 font-display text-2xl">
								Reconhecer para agir.
							</p>
						</div>
						<div className="flex items-center gap-5">
							<div
								className="flex flex-1 flex-wrap items-center justify-between gap-4 text-brand-link"
								aria-hidden="true"
							>
								<Storefront size={30} />
								<ChatCircleDots size={30} />
								<Phone size={30} />
								<CheckCircle size={30} />
							</div>
							<ArrowRight
								className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</div>
					</Link>
					<Link
						to="/foundations/interaction"
						className="group grid min-h-36 gap-5 py-6 sm:grid-cols-2 sm:items-center sm:gap-10"
					>
						<div>
							<span className="text-xs text-muted-foreground">
								05 / Interação e movimento
							</span>
							<p className="mt-2 font-display text-2xl">
								Continuidade em cada ação.
							</p>
						</div>
						<div className="flex items-center gap-5">
							<div className="flex flex-1 items-center gap-3 text-sm">
								<Clock aria-hidden="true" size={24} />
								<span className="h-px flex-1 bg-border" />
								<CheckCircle
									aria-hidden="true"
									size={28}
									className="text-brand-link"
								/>
							</div>
							<ArrowRight
								className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
								aria-hidden="true"
							/>
						</div>
					</Link>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="produto"
				number="03"
				title="Do fundamento à conversa."
				description="Uma seleção do sistema em uso: pedir na Loja, retornar no Entregador e acompanhar no Admin. Cada aplicação preserva o seu contexto."
			>
				<Link
					to="/components"
					className="group flex flex-wrap items-center justify-between gap-8 rounded-2xl bg-identity-teal p-6 text-identity-cream sm:p-10"
				>
					<div>
						<p className="text-xs uppercase tracking-widest">
							O sistema em uso
						</p>
						<p className="mt-5 font-display text-3xl sm:text-5xl">
							Pedir. Retornar.
							<br />
							Acompanhar.
						</p>
					</div>
					<ArrowRight
						size={40}
						aria-hidden="true"
						className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
					/>
				</Link>
			</FoundationBoard>
		</FoundationLayout>
	);
}
