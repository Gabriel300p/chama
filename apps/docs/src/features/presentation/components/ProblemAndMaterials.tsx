import { ArrowUpRightIcon, FileTextIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import briefingUrl from "../../../../../../docs/presentation/desafio-wefit-original.pdf?url&no-inline";
import sources from "../../../../../../docs/presentation/sources.json";
import cover from "../../../../../../docs/presentation/visual/briefing-cover.png";
import { CaseSectionHeading } from "./CaseSectionHeading";

export function ProblemAndMaterials() {
	return (
		<>
			<section
				id="desafio"
				aria-labelledby="desafio-title"
				className="scroll-mt-40 border-b border-border py-12 sm:py-16"
			>
				<div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
					<CaseSectionHeading
						id="desafio-title"
						eyebrow="O problema"
						title="Uma conversa que precisava ganhar contexto."
					>
						<p>
							No cenário do desafio, as lojas procuravam diretamente o celular
							pessoal do entregador. A operação precisava de uma forma
							estruturada de registrar a necessidade de contato e acompanhar o
							retorno.
						</p>
					</CaseSectionHeading>
					<div className="grid gap-4">
						<div className="rounded-2xl bg-card p-5">
							<h3 className="font-semibold">A necessidade da loja</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Explicar uma ocorrência, informar por qual número pode receber o
								retorno e entender o andamento da solicitação.
							</p>
						</div>
						<div className="rounded-2xl bg-card p-5">
							<h3 className="font-semibold">A necessidade do entregador</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Receber referência, mensagem e telefone de retorno, com uma ação
								clara para declarar que a conversa aconteceu.
							</p>
						</div>
						<div className="rounded-2xl bg-card p-5">
							<h3 className="font-semibold">A necessidade da operação</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Consultar o mesmo registro, localizar pendências e investigar o
								histórico sem confundir o telefone interno do entregador com o
								contato da loja.
							</p>
						</div>
					</div>
				</div>
				<div className="mt-8 rounded-2xl bg-editorial-soft p-6">
					<p className="font-display text-xl font-medium text-editorial">
						O ponto de partida foi organizar o pedido de conversa, seu contexto
						e sua responsabilidade.
					</p>
					<p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
						O briefing define um cenário fictício. As necessidades orientam o
						protótipo; sua adequação à rotina real ainda precisa ser observada
						com lojas e entregadores.
					</p>
				</div>
				<Link
					to="/product/overview"
					className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Consultar a definição do produto →
				</Link>
			</section>

			<section
				id="comeco"
				aria-labelledby="comeco-title"
				className="scroll-mt-40 border-b border-border py-12 sm:py-16"
			>
				<CaseSectionHeading
					id="comeco-title"
					eyebrow="Como comecei"
					title="Transformei o briefing em uma base de trabalho."
				>
					<p>
						Parti do PDF e organizei seu conteúdo em Markdown. Separei o que era
						obrigatório, quais perguntas estavam abertas e como seria possível
						verificar a entrega. Os primeiros arquivos foram versionados em
						12/11, antes da primeira implementação.
					</p>
				</CaseSectionHeading>
				<div className="mt-8 grid gap-6 md:grid-cols-2">
					<a
						href={briefingUrl}
						target="_blank"
						rel="noreferrer"
						aria-label="Abrir PDF original do teste em nova aba"
						className="min-w-0 overflow-hidden rounded-2xl bg-card p-5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
					>
						<div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-secondary p-4 sm:h-80">
							<img
								src={cover}
								width="695"
								height="900"
								alt="Capa original do teste prático WeFit"
								loading="lazy"
								className="h-full max-h-full min-h-0 w-full object-contain"
							/>
						</div>
						<div className="mt-5 flex items-center justify-between gap-4">
							<h3 className="font-display text-xl font-semibold">
								O PDF recebido
							</h3>
							<ArrowUpRightIcon aria-hidden="true" />
						</div>
						<p className="mt-2 text-sm text-muted-foreground">
							8 páginas com contexto, regras, escopo e orientação para
							apresentar.
						</p>
					</a>
					<Link
						to="/apresentacao/processo"
						hash="documentos-iniciais"
						className="min-w-0 overflow-hidden rounded-2xl bg-card p-5 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
					>
						<div className="flex h-64 flex-col justify-center gap-5 rounded-xl bg-secondary p-5 sm:h-80">
							<p className="font-mono text-sm font-semibold text-editorial">
								chama/
							</p>
							{sources.documents.map((document) => (
								<div
									key={document.sourcePath}
									className="flex items-center gap-3"
								>
									<FileTextIcon
										size={18}
										className="shrink-0 text-editorial"
										aria-hidden="true"
									/>
									<span className="min-w-0 break-all font-mono text-xs text-foreground">
										{document.sourcePath}
									</span>
								</div>
							))}
						</div>
						<div className="mt-5 flex items-center justify-between gap-4">
							<h3 className="font-display text-xl font-semibold">
								Os primeiros Markdown
							</h3>
							<ArrowUpRightIcon aria-hidden="true" />
						</div>
						<p className="mt-2 text-sm text-muted-foreground">
							Ler e baixar as cinco versões originais, preservadas do commit
							ad15a2f.
						</p>
					</Link>
				</div>
				<div className="mt-8 grid gap-6 sm:grid-cols-3">
					{[
						[
							"Dar contexto aos agentes",
							"Deixar problema, regras e critérios disponíveis para consulta ao longo das iterações.",
						],
						[
							"Separar exigência de hipótese",
							"As pendências P01–P04 foram registradas como escolhas a decidir e justificar.",
						],
						[
							"Definir como conferir",
							"Os critérios de aceite transformaram o escopo em cenários verificáveis.",
						],
					].map(([title, text]) => (
						<div key={title}>
							<h3 className="font-semibold">{title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{text}
							</p>
						</div>
					))}
				</div>
				<p className="mt-6 text-xs leading-relaxed text-muted-foreground">
					A organização para facilitar a leitura pelos agentes é uma intenção
					relatada por Gabriel. Não há comparação medida de economia de tokens.
				</p>
			</section>
		</>
	);
}
