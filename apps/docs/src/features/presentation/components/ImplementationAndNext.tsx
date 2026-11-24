import { ArrowRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { CaseSectionHeading } from "./CaseSectionHeading";

export function ImplementationAndNext() {
	return (
		<>
			<section
				id="ia"
				aria-labelledby="ia-title"
				className="scroll-mt-40 border-b border-border py-12 sm:py-16"
			>
				<CaseSectionHeading
					id="ia-title"
					eyebrow="Colaboração com IA"
					title="Contexto, exploração, revisão e execução."
				>
					<p>
						A IA apoiou a organização do escopo, a exploração de alternativas, o
						código, as verificações e os materiais visuais. Eu defini
						prioridades, indiquei referências, questionei resultados e refinei
						as escolhas ao longo do processo.
					</p>
				</CaseSectionHeading>
				<ol className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
					{[
						[
							"Orientar",
							"Briefing, regras e contexto do projeto como base para o trabalho dos agentes.",
						],
						[
							"Explorar",
							"Alternativas de jornada, interface, marca e arquitetura para discutir consequências.",
						],
						[
							"Revisar",
							"Feedback sobre o que ficou complexo, confuso ou distante da tarefa.",
						],
						[
							"Conferir",
							"Inspeção do resultado, checks técnicos e evidências das versões examinadas.",
						],
					].map(([title, text], index) => (
						<li key={title} className="rounded-2xl bg-card p-5">
							<p className="text-xs font-semibold text-editorial">
								0{index + 1}
							</p>
							<h3 className="mt-4 font-display text-xl font-semibold">
								{title}
							</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{text}
							</p>
						</li>
					))}
				</ol>
				<div className="mt-7 grid gap-6 rounded-2xl bg-editorial-soft p-6 sm:p-8 lg:grid-cols-2">
					<div>
						<h3 className="font-semibold text-editorial">
							Um exemplo de julgamento
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							O formulário de sete resultados ampliava a tarefa do Entregador.
							Rejeitei essa proposta e pedi a retomada do deslize direto, com a
							decisão posterior da Loja. Essa mudança está registrada nas regras
							e no histórico.
						</p>
					</div>
					<div>
						<h3 className="font-semibold text-editorial">
							Um processo que também precisou de correção
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							A primeira execução das pranchas no Figma apresentou problemas de
							texto e Auto Layout. Pedi uma alternativa, e o material foi
							reconstruído no Paper. O registro preserva a tentativa e seus
							limites.
						</p>
					</div>
				</div>
				<p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
					Os fluxos publicados de solicitação, retorno e acompanhamento executam
					regras programadas e um serviço demonstrativo. O uso de IA descrito
					neste case pertence ao processo de construção. A ficha técnica
					registra ferramentas comprovadas e identifica o que não foi
					registrado.
				</p>
				<Link
					to="/engineering/process"
					className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Consultar o processo e as evidências de IA →
				</Link>
			</section>

			<section
				id="arquitetura"
				aria-labelledby="arquitetura-title"
				className="scroll-mt-40 border-b border-border py-12 sm:py-16"
			>
				<CaseSectionHeading
					id="arquitetura-title"
					eyebrow="Como funciona"
					title="A mesma informação entre apps e dispositivos."
				>
					<p>
						A primeira versão compartilhava a memória da mesma aba. Pedi uma
						alternativa para demonstrar o fluxo por HTTPS. A evolução trouxe uma
						API em memória, comunicação HTTP e eventos SSE para atualizar as
						experiências.
					</p>
				</CaseSectionHeading>
				<div className="mt-8 rounded-2xl bg-card p-6 sm:p-8">
					<div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
						<div className="rounded-xl bg-secondary p-5">
							<h3 className="font-display text-xl font-semibold">
								Loja · Entregador · Admin
							</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								Interfaces com suas próprias tarefas, consultas e estados de
								interação.
							</p>
						</div>
						<ArrowRightIcon
							aria-hidden="true"
							className="rotate-90 justify-self-center text-editorial lg:rotate-0"
							size={24}
						/>
						<div className="rounded-xl bg-editorial-soft p-5">
							<h3 className="font-display text-xl font-semibold text-editorial">
								HTTP + SSE
							</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								Ações chegam ao servidor. Eventos avisam mudanças e os clientes
								consultam o estado atualizado.
							</p>
						</div>
						<ArrowRightIcon
							aria-hidden="true"
							className="rotate-90 justify-self-center text-editorial lg:rotate-0"
							size={24}
						/>
						<div className="rounded-xl bg-secondary p-5">
							<h3 className="font-display text-xl font-semibold">
								API e memória comum
							</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								Validação de ações, controle de versões e histórico do mesmo
								registro.
							</p>
						</div>
					</div>
				</div>
				<div className="mt-7 grid gap-6 lg:grid-cols-3">
					<div>
						<h3 className="font-semibold">Responsabilidades separadas</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							UI apresenta; Data organiza consultas; Domain define contratos e
							regras; Transport trata a comunicação. O monorepo mantém essa base
							compartilhada sem duplicar a regra em cada tela.
						</p>
					</div>
					<div>
						<h3 className="font-semibold">Consistência nas exceções</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							Versões e recibos de operação ajudam a recusar escritas antigas e
							recuperar respostas incertas. Retomar a conexão inclui consultar o
							estado corrente.
						</p>
					</div>
					<div>
						<h3 className="font-semibold">Limites da demonstração</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							Os dados são fictícios e vivem em memória. Identidade, autorização
							e persistência durável de produção são próximos trabalhos. Push
							real é uma evolução opcional, dependente de configuração e
							dispositivo.
						</p>
					</div>
				</div>
				<ul
					className="mt-7 flex flex-wrap gap-2"
					aria-label="Tecnologias da implementação"
				>
					{[
						"React",
						"TypeScript",
						"Vite",
						"Nx",
						"HTTP",
						"SSE",
						"React Query",
						"Zod",
					].map((label) => (
						<li
							key={label}
							className="rounded-lg bg-secondary px-3 py-2 text-xs font-semibold"
						>
							{label}
						</li>
					))}
				</ul>
				<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
					<Link
						to="/engineering/architecture"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Explorar a arquitetura →
					</Link>
					<Link
						to="/product/delivery"
						className="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4"
					>
						Conferir a entrega e suas verificações →
					</Link>
				</div>
			</section>

			<section
				id="proximos-passos"
				aria-labelledby="proximos-passos-title"
				className="scroll-mt-40 py-12 sm:py-16"
			>
				<CaseSectionHeading
					id="proximos-passos-title"
					eyebrow="O que falta aprender"
					title="Uma entrega funcional abre novas perguntas."
				>
					<p>
						As verificações de comportamento, integração, navegador e
						acessibilidade sustentam a implementação examinada. A compreensão do
						fluxo por usuários e seu impacto na operação seguem como próximos
						aprendizados.
					</p>
				</CaseSectionHeading>
				<div className="mt-8 grid gap-5 lg:grid-cols-3">
					{[
						[
							"Validar a experiência",
							"Observar lojas e entregadores solicitando retorno, interpretando a espera e decidindo se reabrem. Investigar dúvidas, falhas e formas de trabalho que o cenário fictício não cobre.",
						],
						[
							"Definir sucesso e medir",
							"Estabelecer uma linha de base para tempo até retorno, reaberturas e encerramentos automáticos. Segmentar os casos e entender seus motivos antes de atribuir melhora a uma métrica.",
						],
						[
							"Preparar um piloto real",
							"Alinhar vínculos, responsabilidade e prazos. Priorizar identidade, permissões, persistência e observabilidade. Validar alcance e confiabilidade do canal de notificação nos dispositivos usados.",
						],
					].map(([title, text]) => (
						<article key={title} className="rounded-2xl bg-card p-6">
							<h3 className="font-display text-xl font-semibold">{title}</h3>
							<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
								{text}
							</p>
						</article>
					))}
				</div>
				<div className="mt-8 rounded-2xl bg-editorial-soft p-6 sm:p-8">
					<p className="max-w-3xl font-display text-2xl leading-snug text-editorial">
						Minha contribuição foi transformar uma demanda em um percurso de
						decisões, dar direção à construção com IA e continuar revisando o
						produto quando surgiram perguntas melhores.
					</p>
					<p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
						O case preserva hipóteses, tentativas e revisões. Os próximos passos
						conectam essa construção ao que ainda precisa ser aprendido com quem
						usaria o Chama.
					</p>
				</div>
				<Link
					to="/product/backlog"
					className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Ver hipóteses e evoluções no backlog →
				</Link>
			</section>
		</>
	);
}
