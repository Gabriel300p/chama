import { Link } from "@tanstack/react-router";
import { AppCards } from "../../shared/components/AppCards";
import { ContactJourney } from "../../shared/components/ContactJourney";
import { ProductChoices } from "../../shared/components/ProductChoices";
import { brandLandingUrl } from "../../shared/content/product-apps";

function Overview() {
	return (
		<div
			data-central-home
			className="mx-auto w-full max-w-[1100px] text-foreground"
		>
			<header className="pb-10 pt-4 sm:pb-14">
				<div className="mb-9 grid items-center gap-7 xl:grid-cols-2 xl:gap-12">
					<div>
						<p className="text-xs font-semibold text-editorial">
							Chama / Central do Produto
						</p>
						<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display text-editorial-foreground mt-5 font-display text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
							Precisou? Chama.
						</h1>
						<p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
							Um pedido de retorno conecta a Loja, o Entregador e quem acompanha
							a operação.
						</p>
					</div>
					<div>
						<p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
							Entenda o problema, conheça as escolhas e explore os três apps.
							Para ir além, cada assunto reúne seus fluxos, decisões e
							evidências.
						</p>
						<div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
							<Link
								to="/product/overview"
								className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
							>
								Entender o produto →
							</Link>
							<a
								aria-label="Ver landing da marca (abre em nova aba)"
								href={brandLandingUrl()}
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 py-2 text-sm font-medium text-brand-link transition-colors hover:bg-secondary motion-reduce:transition-none"
							>
								Ver landing da marca ↗
								<span className="sr-only"> (nova aba)</span>
							</a>
						</div>
					</div>
				</div>
				<Link
					to="/design/creative-process"
					className="mb-8 inline-flex min-h-12 items-center gap-3 text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Como o Chama ganhou forma <span aria-hidden="true">→</span>
				</Link>
				<AppCards />
				<p className="mt-5 text-xs leading-relaxed text-muted-foreground">
					Produto fictício para o desafio da WeFit · Gabriel · Ilustrações de
					Loja, Entregador e Operação.
				</p>
			</header>
			<section
				aria-labelledby="problema-title"
				className="border-t border-border py-10 sm:py-12"
			>
				<p className="text-xs font-medium uppercase tracking-wider text-editorial">
					01 / O problema
				</p>
				<div className="mt-5 grid gap-6 md:grid-cols-2">
					<h2
						id="problema-title"
						className="themed:font-brand-heading themed:font-display max-w-lg font-display text-3xl font-medium leading-tight tracking-tight"
					>
						Quem precisa conversar não deveria perder o contexto.
					</h2>
					<div>
						<p className="text-base leading-relaxed text-muted-foreground">
							No cenário do desafio, a Loja procura o telefone pessoal do
							Entregador para tratar uma ocorrência. O assunto fica disperso, e
							a Operação perde uma visão comum de quem espera retorno.
						</p>
						<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
							O Chama reúne o pedido em um registro: quem chamou, sobre o que
							precisa conversar e por qual número pode receber o retorno.
						</p>
						<Link
							to="/product/overview"
							hash="problema"
							className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand-link underline underline-offset-4"
						>
							Explorar contexto, públicos e proposta →
						</Link>
					</div>
				</div>
			</section>
			<section
				aria-labelledby="funcionamento-title"
				className="border-t border-border py-10 sm:py-12"
			>
				<p className="text-xs font-medium uppercase tracking-wider text-editorial">
					02 / O funcionamento
				</p>
				<h2
					id="funcionamento-title"
					className="themed:font-brand-heading themed:font-display mt-4 font-display text-3xl font-medium leading-tight tracking-tight"
				>
					Um contato. Três perspectivas.
				</h2>
				<p className="mb-7 mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
					A Loja solicita, o Entregador retorna e a Operação acompanha desde a
					criação. Confirmar a conversa é diferente de resolver a entrega.
				</p>
				<ContactJourney />
				<Link
					to="/product/journey"
					className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-brand-link underline underline-offset-4"
				>
					Ver a jornada e como experimentar →
				</Link>
			</section>
			<section
				aria-labelledby="decisoes-title"
				className="border-t border-border py-10 sm:py-12"
			>
				<p className="text-xs font-medium uppercase tracking-wider text-editorial">
					03 / As escolhas
				</p>
				<h2
					id="decisoes-title"
					className="themed:font-brand-heading themed:font-display mb-7 mt-4 font-display text-3xl font-medium leading-tight tracking-tight"
				>
					Menos procura. Mais contexto.
				</h2>
				<ProductChoices />
				<Link
					to="/product/decisions"
					className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-brand-link underline underline-offset-4"
				>
					Conhecer os motivos e as consequências →
				</Link>
			</section>
			<section
				aria-labelledby="construcao-title"
				className="border-t border-border py-10 sm:py-12"
			>
				<p className="text-xs font-medium uppercase tracking-wider text-editorial">
					04 / A construção
				</p>
				<h2
					id="construcao-title"
					className="themed:font-brand-heading themed:font-display mt-4 font-display text-3xl font-medium leading-tight tracking-tight"
				>
					Da intenção à experiência.
				</h2>
				<div className="mt-7 grid gap-7 md:grid-cols-2">
					<div>
						<h3 className="themed:font-brand-heading themed:font-display font-display text-xl font-medium">
							Uma identidade que vira sistema.
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							Marca, fundamentos e componentes conectam a expressão do Chama às
							tarefas de cada interface.
						</p>
						<p className="mt-3 flex flex-wrap gap-x-5">
							<Link
								to="/brand"
								className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							>
								Guia da marca →
							</Link>
							<Link
								to="/components"
								className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							>
								Componentes →
							</Link>
						</p>
					</div>
					<div>
						<h3 className="themed:font-brand-heading themed:font-display font-display text-xl font-medium">
							IA na execução. Critério nas escolhas.
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							Alternativas, revisão humana e verificações aparecem nos exemplos
							do processo. A arquitetura explica como as três experiências se
							conectam.
						</p>
						<p className="mt-3 flex flex-wrap gap-x-5">
							<Link
								to="/engineering/process"
								className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							>
								Construção com IA →
							</Link>
							<Link
								to="/engineering/architecture"
								className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							>
								Arquitetura →
							</Link>
						</p>
					</div>
				</div>
			</section>
			<section
				aria-labelledby="entrega-title"
				className="border-t border-border py-10 sm:py-12"
			>
				<p className="text-xs font-medium uppercase tracking-wider text-editorial">
					05 / O produto hoje
				</p>
				<h2
					id="entrega-title"
					className="themed:font-brand-heading themed:font-display mt-4 font-display text-3xl font-medium leading-tight tracking-tight"
				>
					Explore o que existe. Entenda o que vem depois.
				</h2>
				<div className="mt-6 grid gap-7 md:grid-cols-2">
					<div>
						<p className="text-base leading-relaxed text-muted-foreground">
							Os apps permitem percorrer o pedido de retorno entre as três
							experiências. A visão da versão atual reúne o funcionamento
							disponível e as evidências técnicas.
						</p>
						<Link
							to="/product/delivery"
							className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand-link underline underline-offset-4"
						>
							Explorar versão atual e evidências →
						</Link>
					</div>
					<div>
						<p className="text-sm leading-relaxed text-muted-foreground">
							O cenário é fictício. Compreensão em uso real e impacto
							operacional ainda precisam ser avaliados. As possibilidades de
							evolução têm contexto e páginas próprias no backlog.
						</p>
						<p className="mt-3 flex flex-wrap gap-x-5">
							<Link
								to="/product/traceability"
								className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							>
								Critérios de avaliação →
							</Link>
							<Link
								to="/product/backlog"
								className="inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
							>
								Explorar evoluções →
							</Link>
						</p>
					</div>
				</div>
			</section>
		</div>
	);
}
export { Overview };
