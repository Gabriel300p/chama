import { CheckCircle, Clock } from "@phosphor-icons/react";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { MotionBoard } from "./MotionBoard";
import { TechnicalDetails } from "./TechnicalDetails";

export function FoundationInteraction() {
	return (
		<FoundationLayout
			title="Uma resposta para cada gesto."
			description="Foco, estados e movimento tornam a interface compreensível enquanto ela muda. A pessoa mantém o controle do ritmo."
			sections={[
				{ id: "continuidade", label: "Movimento" },
				{ id: "foco", label: "Foco e teclado" },
				{ id: "estados", label: "Estados" },
			]}
		>
			<FoundationBoard
				id="continuidade"
				number="01"
				title="Mudar sem perder o contexto."
				description="A demonstração mantém mensagem e pedido no lugar enquanto troca o estado. Ela ilustra continuidade visual; ligar e confirmar continuam sendo ações humanas no produto."
			>
				<MotionBoard />
				<TechnicalDetails title="Ver movimento e redução de animação">
					<p>
						A transição demonstrativa usa 240 ms com Framer Motion, já presente
						no Chama. A Loja também usa transições de painel de 240 ms e ajuste
						de tamanho de 280 ms. Os tempos variam conforme a interação; não
						existe uma duração única para os apps.
					</p>
					<p className="mt-4">
						A preferência de movimento reduzido é respeitada inclusive se mudar
						com a página aberta: o conteúdo continua acessível, sem
						deslocamento. Não há carrossel automático nem envio de dados nesta
						demonstração.
					</p>
				</TechnicalDetails>
			</FoundationBoard>
			<FoundationBoard
				id="foco"
				number="02"
				title="O próximo passo também é visível no teclado."
				description="Use Tab para chegar à ação abaixo. O contorno identifica o foco sem depender do mouse; Enter abre o exemplo da Loja."
			>
				<div className="flex min-h-64 flex-col justify-between gap-8 rounded-2xl bg-card p-6 ring-1 ring-border sm:rounded-3xl sm:p-10">
					<p className="font-display text-3xl sm:text-4xl">
						Tab → foco.
						<br />
						Enter → próximo passo.
					</p>
					<div className="flex flex-wrap items-center gap-5">
						<a
							href="/components#solicitar"
							className="inline-flex min-h-12 items-center rounded-lg bg-secondary px-6 text-sm font-semibold underline underline-offset-4"
						>
							Ver o momento da Loja →
						</a>
						<span className="text-xs text-muted-foreground">
							O destaque aparece ao navegar pelo teclado.
						</span>
					</div>
				</div>
				<TechnicalDetails title="Ver critérios de acessibilidade">
					<ul className="list-disc space-y-3 pl-5">
						<li>
							Contorno de foco de 2 px, afastado 3 px, no tema da Central.
						</li>
						<li>
							Botões nativos respondem a Enter e Espaço; links navegam com
							Enter.
						</li>
						<li>
							Controles com rótulos persistentes e mensagens de erro associadas.
						</li>
						<li>
							Diálogos preservam o foco dentro da camada e o devolvem ao
							acionador ao fechar.
						</li>
						<li>
							Rótulos, mensagens e áreas de interação continuam legíveis no
							celular.
						</li>
					</ul>
				</TechnicalDetails>
			</FoundationBoard>
			<FoundationBoard
				id="estados"
				number="03"
				title="A palavra completa o sinal."
				description="A espera e a confirmação mantêm texto e ícone. A cor reforça o significado, sem ser a única informação."
			>
				<div className="grid overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-2 sm:rounded-3xl">
					<div className="p-6 sm:p-10">
						<Clock size={36} aria-hidden="true" />
						<p className="mt-8 font-display text-2xl">Aguardando retorno</p>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							A solicitação continua aberta. A espera acompanha o contexto.
						</p>
					</div>
					<div className="bg-secondary p-6 sm:p-10">
						<CheckCircle size={36} aria-hidden="true" />
						<p className="mt-8 font-display text-2xl">Conversa confirmada</p>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							O entregador confirmou o atendimento. Abrir o discador, sozinho,
							não muda o estado.
						</p>
					</div>
				</div>
			</FoundationBoard>
		</FoundationLayout>
	);
}
