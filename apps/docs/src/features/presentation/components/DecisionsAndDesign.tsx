import logo from "@chama/assets/logos/chama-horizontal-reverso.svg";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import story from "../../../../../../docs/presentation/story.json";
import { CaseSectionHeading } from "./CaseSectionHeading";

export function DecisionsAndDesign() {
	return (
		<>
			<section
				id="decisoes"
				aria-labelledby="decisoes-title"
				className="scroll-mt-40 border-b border-border py-12 sm:py-16"
			>
				<CaseSectionHeading
					id="decisoes-title"
					eyebrow="Julgamento de produto"
					title="As perguntas que mudaram a solução."
				>
					<p>
						Minha contribuição aparece quando a implementação precisa ser
						questionada. O gesto de confirmar, o papel da Loja e a organização
						do detalhe exigiram decisões sobre negócio e experiência.
					</p>
				</CaseSectionHeading>
				<div className="mt-8 grid gap-6 lg:grid-cols-2">
					<article className="rounded-2xl bg-card p-6 sm:p-7">
						<p className="text-xs font-semibold uppercase tracking-wide text-editorial">
							O significado de atendimento
						</p>
						<blockquote className="mt-5 font-display text-2xl leading-snug">
							“{story.steps[4].conversation.excerpt}”
						</blockquote>
						<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
							A revisão separou o relato do Entregador da decisão da Loja.
							Depois de explorar um formulário de resultados, recuperei o
							deslize direto e mantive a possibilidade de reabrir com uma
							descrição.
						</p>
						<p className="mt-4 text-sm leading-relaxed">
							<strong>Consequência.</strong> Mais clareza sobre quem decide, com
							novos estados, prazos e histórico para sustentar essa escolha.
						</p>
					</article>
					<article className="rounded-2xl bg-card p-6 sm:p-7">
						<p className="text-xs font-semibold uppercase tracking-wide text-editorial">
							A hierarquia do detalhe
						</p>
						<blockquote className="mt-5 font-display text-2xl leading-snug">
							“{story.steps[5].conversation.excerpt}”
						</blockquote>
						<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
							Pedi uma organização mais útil para mensagem, participantes e
							atividade. Corrigi a direção quando o detalhe começou a repetir a
							composição da tela principal.
						</p>
						<p className="mt-4 text-sm leading-relaxed">
							<strong>Consequência.</strong> A revisão preservou a função de
							consulta da modal e aproveitou o espaço do histórico. Sua
							compreensão ainda precisa ser observada com usuários.
						</p>
					</article>
				</div>
				<div className="mt-7 rounded-2xl bg-secondary p-5 sm:p-7">
					<h3 className="font-semibold">A regra atual, em um olhar</h3>
					<div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
						<span className="rounded-lg bg-card px-4 py-3">
							Aguardando retorno
						</span>
						<ArrowRightIcon aria-hidden="true" />
						<span className="rounded-lg bg-editorial-soft px-4 py-3 font-semibold text-editorial">
							Aguardando Loja
						</span>
						<ArrowRightIcon aria-hidden="true" />
						<span className="rounded-lg bg-card px-4 py-3">Encerrada</span>
					</div>
					<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
						A Loja pode finalizar ou reabrir. Sem decisão em 24 horas após o
						retorno, o servidor encerra com a identificação “Loja não
						confirmou”. A reabertura preserva o registro e o histórico, dentro
						dos prazos definidos. Abrir o discador, informar retorno e encerrar
						são acontecimentos diferentes.
					</p>
				</div>
				<div className="mt-7 grid gap-5 sm:grid-cols-3">
					{[
						[
							"Telefones com papéis distintos",
							"O número informado pela Loja serve ao retorno. O telefone interno do entregador fica na operação.",
						],
						[
							"Estados com significado",
							"Vazio, carregamento e falha são tratados separadamente. A ausência de contatos precisa ser compreensível.",
						],
						[
							"Consulta para investigar",
							"Busca e filtros combinados ajudam o Admin a encontrar uma ocorrência sem depender apenas do código do pedido.",
						],
					].map(([title, text]) => (
						<div key={title}>
							<h3 className="font-semibold">{title}</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{text}
							</p>
						</div>
					))}
				</div>
				<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
					<Link
						to="/product/backlog/registro-retorno-contestacao"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Consultar B11 →
					</Link>
					<Link
						to="/rules"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Abrir as regras canônicas →
					</Link>
				</div>
			</section>

			<section
				id="linguagem"
				aria-labelledby="linguagem-title"
				className="scroll-mt-40 border-b border-border py-12 sm:py-16"
			>
				<CaseSectionHeading
					id="linguagem-title"
					eyebrow="Marca e sistema"
					title="Uma identidade que acompanha a tarefa."
				>
					<p>
						A marca, a interface e a documentação foram construídas como partes
						da mesma experiência. Escolhi e refinei a direção visual, enquanto a
						Central passou a reunir fundamentos, componentes reais e padrões de
						uso.
					</p>
				</CaseSectionHeading>
				<div className="mt-8 grid gap-6 lg:grid-cols-2">
					<div className="overflow-hidden rounded-2xl bg-card">
						<div className="grid min-h-56 place-items-center bg-identity-teal p-8">
							<img
								src={logo}
								alt="Assinatura oficial do Chama na versão reversa"
								width="856"
								height="256"
								loading="lazy"
								className="w-full max-w-sm"
							/>
						</div>
						<div className="grid grid-cols-3 text-center text-xs font-semibold">
							<div className="bg-identity-orange px-2 py-5 text-identity-navy">
								Ação
							</div>
							<div className="bg-identity-teal px-2 py-5 text-identity-cream">
								Apoio
							</div>
							<div className="bg-identity-cream px-2 py-5 text-identity-navy">
								Acolhimento
							</div>
						</div>
						<p className="p-5 text-sm leading-relaxed text-muted-foreground">
							A direção C — Assinatura foi escolhida e refinada. Vetores, cores,
							proteção e aplicações ficaram registrados no guia da marca.
						</p>
					</div>
					<div className="rounded-2xl bg-secondary p-6 sm:p-8">
						<p className="font-display text-4xl leading-tight tracking-tight text-editorial-foreground">
							Precisou?
							<br />
							Chama.
						</p>
						<p className="mt-6 text-sm leading-relaxed text-muted-foreground">
							Bricolage Grotesque nos títulos e Manrope na leitura. Cores e
							tokens têm funções definidas, com temas e estados que acompanham
							os componentes.
						</p>
						<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
							A documentação ganhou exemplos interativos de campos, tabelas,
							diálogos, filtros e notificações, conectados ao produto. O
							catálogo evolui a partir das necessidades reais das interfaces.
						</p>
					</div>
				</div>
				<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
					<Link
						to="/brand"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Explorar a marca →
					</Link>
					<Link
						to="/foundations"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Abrir fundamentos e componentes →
					</Link>
					<Link
						to="/design/creative-process"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Consultar o processo criativo →
					</Link>
				</div>
			</section>
		</>
	);
}
