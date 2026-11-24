import {
	ArrowRightIcon,
	ArrowUpRightIcon,
	FileTextIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import admin from "../../../../../../docs/evidence/chama-engineering-showcases/admin-dashboard.png";
import courier from "../../../../../../docs/evidence/chama-engineering-showcases/courier-conversation.png";
import store from "../../../../../../docs/evidence/chama-loja-central/form-desktop.png";
import briefingUrl from "../../../../../../docs/presentation/desafio-wefit-original.pdf?url&no-inline";
import story from "../../../../../../docs/presentation/story.json";
import cover from "../../../../../../docs/presentation/visual/briefing-cover.png";
import { AppIllustration } from "../../../shared/components/AppCards/illustrations/AppIllustration";
import { demoOrigin, ProductApps } from "../../../shared/content/product-apps";
import { StageIntro } from "./StageIntro";

const AppImages = { loja: store, entregador: courier, admin };
const AppRoles = {
	loja: "Solicitar",
	entregador: "Retornar",
	admin: "Acompanhar",
};
const Documents = [
	"README.md",
	"docs/requisitos.md",
	"regras.md",
	"docs/fluxos.md",
	"docs/criterios-aceite.md",
];

export function PresentationPanels({ active }: { active: string }) {
	return (
		<div className="min-w-0">
			<section
				id="desafio"
				hidden={active !== "desafio"}
				aria-labelledby="desafio-title"
			>
				<div className="grid items-center gap-8 py-8 sm:py-10 xl:grid-cols-[0.9fr_1.1fr] xl:gap-12">
					<div>
						<StageIntro
							id="desafio-title"
							eyebrow="01 / A demanda"
							title={
								<>
									Uma conversa.
									<br />
									Três perspectivas.
								</>
							}
						>
							<p>
								A loja precisa de um retorno. O entregador precisa de contexto.
								A operação precisa acompanhar o que aconteceu.
							</p>
						</StageIntro>
						<p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
							No cenário do teste, o contato direto com o telefone pessoal do
							entregador deixava essa conversa fora do acompanhamento da
							operação.
						</p>
						<Link
							to="/product/overview"
							className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-link underline underline-offset-4"
						>
							Explorar o problema <ArrowUpRightIcon aria-hidden="true" />
						</Link>
					</div>
					<div className="overflow-hidden rounded-3xl bg-card p-5 sm:p-7">
						<p className="text-xs font-semibold text-muted-foreground">
							O mesmo contato, do balcão à operação.
						</p>
						<div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
							{ProductApps.map((app, index) => (
								<div key={app.key} className="min-w-0">
									<div aria-hidden="true" className="aspect-square w-full">
										<AppIllustration app={app.key} />
									</div>
									<p className="mt-4 text-xs text-muted-foreground">
										0{index + 1}
									</p>
									<h3 className="mt-2 font-display text-base font-semibold sm:text-xl">
										{app.key === "admin" ? "Operação" : app.name}
									</h3>
									<p className="mt-1 text-xs text-muted-foreground">
										{AppRoles[app.key]}
									</p>
								</div>
							))}
						</div>
						<div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground">
							<span>Solicitação</span>
							<ArrowRightIcon aria-hidden="true" />
							<span>Retorno</span>
							<ArrowRightIcon aria-hidden="true" />
							<span>Decisão da Loja</span>
						</div>
					</div>
				</div>
			</section>

			<section
				id="comeco"
				hidden={active !== "comeco"}
				aria-labelledby="comeco-title"
			>
				<div className="grid items-center gap-8 py-8 sm:py-10 xl:grid-cols-[0.8fr_1.2fr] xl:gap-10">
					<div>
						<StageIntro
							id="comeco-title"
							eyebrow="02 / Antes de construir"
							title={<>Primeiro, organizei o contexto.</>}
						>
							<p>
								Parti do PDF e estruturei a demanda em Markdown. Requisitos,
								regras, fluxos e critérios de aceite ficaram acessíveis durante
								a construção com os agentes.
							</p>
						</StageIntro>
						<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
							Os primeiros documentos foram versionados em 12/11, antes da
							primeira implementação.
						</p>
						<Link
							to="/apresentacao/processo"
							className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-link underline underline-offset-4"
						>
							Ver o passo a passo e os commits{" "}
							<ArrowUpRightIcon aria-hidden="true" />
						</Link>
					</div>
					<div className="grid gap-4 sm:grid-cols-2">
						<a
							href={briefingUrl}
							target="_blank"
							rel="noreferrer"
							aria-label="Abrir PDF original do teste em nova aba"
							className="group overflow-hidden rounded-2xl bg-card p-4 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
						>
							<div className="grid h-56 place-items-center overflow-hidden rounded-lg bg-secondary p-3 sm:h-64">
								<img
									src={cover}
									width="695"
									height="900"
									alt="Capa original do teste prático WeFit, Entender, estruturar e construir com IA"
									className="h-full max-h-full w-full object-contain"
									loading="lazy"
								/>
							</div>
							<div className="mt-4 flex items-center justify-between gap-2 font-semibold">
								<span>PDF original</span>
								<ArrowUpRightIcon aria-hidden="true" />
							</div>
							<p className="mt-2 text-xs text-muted-foreground">
								A demanda recebida · 8 páginas
							</p>
						</a>
						<Link
							to="/apresentacao/processo"
							hash="documentos-iniciais"
							className="overflow-hidden rounded-2xl bg-card p-4 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
						>
							<div className="flex h-56 flex-col justify-center gap-4 overflow-hidden rounded-lg bg-secondary px-3 py-5 sm:h-64">
								<p className="font-mono text-xs font-semibold text-editorial">
									chama/
								</p>
								{Documents.map((file) => (
									<div key={file} className="flex items-center gap-2">
										<FileTextIcon
											size={16}
											className="shrink-0 text-editorial"
											aria-hidden="true"
										/>
										<span className="min-w-0 break-all font-mono text-[11px] text-foreground">
											{file}
										</span>
									</div>
								))}
							</div>
							<div className="mt-4 flex items-center justify-between gap-2 font-semibold">
								<span>Primeiros Markdown</span>
								<ArrowUpRightIcon aria-hidden="true" />
							</div>
							<p className="mt-2 text-xs text-muted-foreground">
								5 arquivos · versões originais de 12/11
							</p>
						</Link>
					</div>
				</div>
			</section>

			<section
				id="produto"
				hidden={active !== "produto"}
				aria-labelledby="produto-title"
			>
				<div className="py-8 sm:py-10">
					<div className="mb-8 grid gap-5 xl:grid-cols-[1.2fr_0.8fr] xl:items-end">
						<StageIntro
							id="produto-title"
							eyebrow="03 / O que construímos"
							title={<>Um contato compartilhado entre três apps.</>}
						>
							<p>
								A Loja solicita, o Entregador retorna e o Admin acompanha. Um
								serviço HTTP/SSE conecta as experiências.
							</p>
						</StageIntro>
						<p className="text-sm leading-relaxed text-muted-foreground">
							A demonstração usa dados fictícios compartilhados em memória. As
							capturas mostram a evolução das interfaces; os links abrem a
							versão publicada.
						</p>
					</div>
					<div className="grid gap-5 md:grid-cols-[1fr_0.65fr_1fr]">
						{ProductApps.map((app) => (
							<a
								key={app.key}
								href={demoOrigin(app)}
								target="_blank"
								rel="noreferrer"
								aria-label={`Abrir ${app.name} em nova aba`}
								className="group min-w-0 overflow-hidden rounded-2xl bg-card p-3 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
							>
								<div className="flex h-52 items-start justify-center overflow-hidden rounded-lg bg-secondary md:h-60">
									<img
										src={AppImages[app.key]}
										alt={`Captura da interface ${app.name} do Chama durante a construção`}
										loading="lazy"
										className="h-full w-full object-contain"
									/>
								</div>
								<div className="mt-4 flex items-center justify-between gap-2">
									<h3 className="font-display text-xl font-semibold">
										{app.name}
									</h3>
									<ArrowUpRightIcon aria-hidden="true" />
								</div>
								<p className="mb-1 mt-1 text-xs text-muted-foreground">
									{AppRoles[app.key]} · abrir demonstração
								</p>
							</a>
						))}
					</div>
				</div>
			</section>

			<section
				id="decisoes"
				hidden={active !== "decisoes"}
				aria-labelledby="decisoes-title"
			>
				<div className="grid items-center gap-8 py-8 sm:py-10 xl:grid-cols-[0.9fr_1.1fr] xl:gap-12">
					<div>
						<StageIntro
							id="decisoes-title"
							eyebrow="04 / Minha contribuição"
							title={<>Dirigir. Questionar. Refinar.</>}
						>
							<p>
								Usei IA para explorar e executar. Minha contribuição aparece no
								recorte, nas perguntas sobre o negócio e nas revisões que
								conduziram o produto.
							</p>
						</StageIntro>
						<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
							O próximo passo é validar as hipóteses com lojas e entregadores.
							Ainda não há impacto operacional medido.
						</p>
						<Link
							to="/apresentacao/processo"
							className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-link underline underline-offset-4"
						>
							Ver minhas decisões nas conversas e commits{" "}
							<ArrowUpRightIcon aria-hidden="true" />
						</Link>
					</div>
					<div className="grid gap-4">
						<article className="rounded-2xl bg-card p-6">
							<p className="text-xs font-semibold uppercase tracking-wide text-editorial">
								A regra de negócio
							</p>
							<blockquote className="mt-4 font-display text-xl leading-snug text-foreground">
								“{story.steps[4].conversation.excerpt}”
							</blockquote>
							<div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
								<span className="rounded-lg bg-secondary px-3 py-2">
									Entregador informa retorno
								</span>
								<ArrowRightIcon aria-hidden="true" />
								<span className="rounded-lg bg-editorial-soft px-3 py-2 font-semibold text-editorial">
									Loja finaliza ou reabre
								</span>
							</div>
							<Link
								to="/product/backlog/registro-retorno-contestacao"
								className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
							>
								Abrir a decisão B11 →
							</Link>
						</article>
						<article className="rounded-2xl bg-card p-6">
							<p className="text-xs font-semibold uppercase tracking-wide text-editorial">
								A experiência
							</p>
							<blockquote className="mt-4 font-display text-xl leading-snug text-foreground">
								“{story.steps[5].conversation.excerpt}”
							</blockquote>
							<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
								A revisão recuperou a hierarquia do detalhe, com mensagem,
								participantes e histórico organizados para consulta.
							</p>
						</article>
					</div>
				</div>
			</section>
		</div>
	);
}
