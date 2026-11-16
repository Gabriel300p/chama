import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { AppCards } from "../AppCards";
import { brandLandingUrl } from "../content/presentation";
import { actionTransition } from "../motion";

function Overview() {
	const reduced = useReducedMotion();
	return (
		<div className="case-home mx-auto max-w-280">
			<header className="case-hero pt-4 pb-14 max-compact:pt-2 max-compact:pb-9">
				<div className="case-hero-top mb-10 grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] items-center gap-x-12 gap-y-7 max-reading:grid-cols-1 max-reading:gap-6 max-compact:mb-7">
					<div>
						<p className="mb-5 text-[11px] leading-[1.7] font-semibold text-brand-link">
							Chama / Engenharia de Produto / Case WeFit
						</p>
						{/* Legacy brand heading rules are unlayered; keep typography overrides local until their migration. */}
						<h1 className="font-display text-case-title! font-medium! whitespace-nowrap [font-optical-sizing:none] [font-variation-settings:'opsz'_24] max-compact:text-case-title-mobile!">
							O bairro chama.
						</h1>
						<p className="case-hero-tagline mt-5 font-display text-case-tagline font-brand-lead">
							A conversa começa.
						</p>
					</div>
					<div className="case-hero-intro min-w-0">
						<p className="max-w-[44ch] text-[15px] leading-[1.7] text-muted-foreground">
							Da ocorrência na loja ao retorno do entregador: três experiências
							conectadas para solicitar, responder e acompanhar.
						</p>
						<div className="case-hero-actions mt-6 flex flex-wrap items-center justify-end gap-x-7 gap-y-4 max-reading:justify-start">
							<motion.a
								className="case-hero-brand-link group/action inline-flex min-h-12 items-center justify-between gap-5 rounded-lg border border-current bg-transparent px-5 py-3.5 text-sm leading-snug font-semibold text-brand-link transition-colors duration-160 ease-action hover:bg-muted motion-reduce:transition-none max-compact:gap-3 max-compact:px-3 max-compact:text-xs"
								href={brandLandingUrl()}
								target="_blank"
								rel="noreferrer"
								aria-label="Ver landing da marca (abre em nova aba)"
								whileHover={reduced ? undefined : { y: -1 }}
								whileTap={reduced ? undefined : { scale: 0.99 }}
								transition={actionTransition}
							>
								Ver landing da marca{" "}
								<span
									className="inline-block transition-transform duration-160 ease-action motion-safe:group-hover/action:translate-x-0.5 motion-safe:group-focus-visible/action:translate-x-0.5 motion-reduce:transition-none motion-safe:group-hover/action:-translate-y-0.5 motion-safe:group-focus-visible/action:-translate-y-0.5"
									aria-hidden="true"
								>
									↗
								</span>
							</motion.a>
							<Link
								className="group/action inline-block py-3 text-sm leading-[1.7] text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none max-compact:text-xs"
								to="/product/overview"
							>
								Explorar documentação{" "}
								<span
									className="inline-block transition-transform duration-160 ease-action motion-safe:group-hover/action:translate-x-0.5 motion-safe:group-focus-visible/action:translate-x-0.5 motion-reduce:transition-none"
									aria-hidden="true"
								>
									→
								</span>
							</Link>
						</div>
					</div>
				</div>
				<AppCards />
				<div className="case-meta mt-6 flex flex-wrap justify-between gap-3 text-xs leading-[1.7] text-muted-foreground">
					<span>Produto fictício para o desafio da WeFit · Gabriel</span>
					<span>Ilustrações 3D · Loja, Entregador e Operação</span>
				</div>
			</header>
			<section
				className="case-home-section border-t border-border py-12 max-compact:py-8"
				aria-labelledby="case-cycle-title"
			>
				<p className="mb-4 max-w-[68ch] text-[10px] leading-[1.7] font-semibold tracking-wider text-muted-foreground uppercase">
					01 / O serviço
				</p>
				<h2
					className="mb-5 max-w-[25ch] font-display text-case-section font-brand-heading [font-optical-sizing:none] [font-variation-settings:'opsz'_24]"
					id="case-cycle-title"
				>
					Quem precisa de retorno encontra um caminho.
				</h2>
				<p className="mb-6 max-w-[68ch] leading-[1.8] text-muted-foreground">
					A loja reúne referência, mensagem e telefone. O entregador recebe o
					contexto e confirma quando a conversa acontece. A operação acompanha o
					mesmo registro, desde o início.
				</p>
				<div className="case-cycle">
					<span>
						<b>01</b> Loja solicita
					</span>
					<span>
						<b>02</b> Entregador retorna
					</span>
					<span>
						<b>03</b> Confirma conversa
					</span>
					<span>
						<b>04</b> Operação acompanha
					</span>
				</div>
				<Link
					className="inline-block py-3 text-sm leading-[1.7] text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
					to="/product/journey"
				>
					Percorrer a jornada e as responsabilidades →
				</Link>
			</section>
			<section
				className="case-home-section border-t border-border py-12 max-compact:py-8"
				aria-labelledby="case-explore-title"
			>
				<p className="mb-4 max-w-[68ch] text-[10px] leading-[1.7] font-semibold tracking-wider text-muted-foreground uppercase">
					02 / Os caminhos de leitura
				</p>
				<h2
					className="mb-5 max-w-[25ch] font-display text-case-section font-brand-heading [font-optical-sizing:none] [font-variation-settings:'opsz'_24]"
					id="case-explore-title"
				>
					A visão geral primeiro. O detalhe, quando precisar.
				</h2>
				<div className="case-explore mt-8 grid grid-cols-3 gap-7 max-reading:gap-5 max-compact:grid-cols-1 max-compact:gap-6">
					<Link
						className="flex min-h-50 flex-col items-start border-t-2 border-border py-6 transition-colors duration-160 ease-action hover:border-brand-link motion-reduce:transition-none max-compact:min-h-0"
						to="/product/decisions"
					>
						<small className="mb-5 text-xs text-brand-link">Produto</small>
						<strong className="mb-3 font-display text-[23px] leading-tight font-brand-heading">
							Escolhas com consequência
						</strong>
						<p className="text-sm leading-[1.7] text-muted-foreground">
							Problema, escopo, decisões e os estados do contato.
						</p>
						<span className="mt-6 text-sm text-brand-link">
							Entender o raciocínio →
						</span>
					</Link>
					<Link
						className="flex min-h-50 flex-col items-start border-t-2 border-border py-6 transition-colors duration-160 ease-action hover:border-brand-link motion-reduce:transition-none max-compact:min-h-0"
						to="/brand"
					>
						<small className="mb-5 text-xs text-brand-link">Design</small>
						<strong className="mb-3 font-display text-[23px] leading-tight font-brand-heading">
							Identidade que vira sistema
						</strong>
						<p className="text-sm leading-[1.7] text-muted-foreground">
							Marca aprovada, fundamentos e 24 componentes e composições reais.
						</p>
						<span className="mt-6 text-sm text-brand-link">
							Explorar marca e interface →
						</span>
					</Link>
					<Link
						className="flex min-h-50 flex-col items-start border-t-2 border-border py-6 transition-colors duration-160 ease-action hover:border-brand-link motion-reduce:transition-none max-compact:min-h-0"
						to="/engineering/process"
					>
						<small className="mb-5 text-xs text-brand-link">
							Engenharia e IA
						</small>
						<strong className="mb-3 font-display text-[23px] leading-tight font-brand-heading">
							Da exploração à evidência
						</strong>
						<p className="text-sm leading-[1.7] text-muted-foreground">
							Colaboração, arquitetura e verificações da implementação.
						</p>
						<span className="mt-6 text-sm text-brand-link">
							Conhecer a construção →
						</span>
					</Link>
				</div>
				<p>
					<Link
						className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
						to="/design/evolution/entregador"
					>
						Uma tela, muitas decisões: explorar a evolução do Entregador →
					</Link>
				</p>
			</section>
			<section
				className="case-home-section border-t border-border py-12 max-compact:py-8"
				aria-labelledby="case-demo-title"
			>
				<p className="mb-4 max-w-[68ch] text-[10px] leading-[1.7] font-semibold tracking-wider text-muted-foreground uppercase">
					03 / A demonstração
				</p>
				<h2
					className="mb-5 max-w-[25ch] font-display text-case-section font-brand-heading [font-optical-sizing:none] [font-variation-settings:'opsz'_24]"
					id="case-demo-title"
				>
					Veja o fluxo acontecer.
				</h2>
				<p className="mb-6 max-w-[68ch] leading-[1.8] text-muted-foreground">
					Da solicitação ao retorno confirmado, percorra o mesmo contato nas
					três experiências. Os apps usam dados fictícios compartilhados em
					memória e exigem acesso ao Tailscale.
				</p>
				<Link
					className="inline-block py-3 text-sm leading-[1.7] text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
					to="/apresentacao/solucao"
				>
					Ver roteiro de demonstração →
				</Link>
			</section>
			<section
				className="case-home-section border-t border-border py-12 max-compact:py-8"
				aria-labelledby="case-evidence-title"
			>
				<p className="mb-4 max-w-[68ch] text-[10px] leading-[1.7] font-semibold tracking-wider text-muted-foreground uppercase">
					04 / A entrega
				</p>
				<h2
					className="mb-5 max-w-[25ch] font-display text-case-section font-brand-heading [font-optical-sizing:none] [font-variation-settings:'opsz'_24]"
					id="case-evidence-title"
				>
					O que sabemos. O que falta aprender.
				</h2>
				<div className="case-scope grid grid-cols-2 gap-10 max-compact:grid-cols-1 max-compact:gap-6">
					<div>
						<h3 className="mb-4 text-[15px]">Implementação verificada</h3>
						<p className="text-[15px] leading-[1.8] text-muted-foreground">
							Criação, confirmação e acompanhamento foram verificados entre os
							três apps por HTTPS. A Central reúne fluxos, regras, componentes e
							evidências versionadas.
						</p>
						<Link
							className="mt-3 inline-block py-3 text-sm leading-[1.7] text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
							to="/product/delivery"
						>
							Conferir entrega e limites →
						</Link>
					</div>
					<div>
						<h3 className="mb-4 text-[15px]">Avaliação ainda necessária</h3>
						<p className="text-[15px] leading-[1.8] text-muted-foreground">
							O cenário e os dados são fictícios. Não há pesquisa com usuários
							ou impacto medido. Compreensão, uso em contexto e evolução
							operacional são próximos passos.
						</p>
						<Link
							className="mt-3 inline-block py-3 text-sm leading-[1.7] text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
							to="/product/traceability"
						>
							Consultar critérios de avaliação →
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}
export { Overview };
