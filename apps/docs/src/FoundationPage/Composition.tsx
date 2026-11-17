import { ApplicationPlate } from "../SystemApplications/ApplicationPlate";
import { SystemApplications } from "../SystemApplications/content";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { TechnicalDetails } from "./TechnicalDetails";

export function FoundationComposition() {
	return (
		<FoundationLayout
			title="Espaço que organiza a conversa."
			description="Proximidade, alinhamento e camadas ajudam a separar o assunto principal das informações de apoio."
			sections={[
				{ id: "camadas", label: "Superfícies" },
				{ id: "espaco", label: "Ritmo e proximidade" },
				{ id: "operacao", label: "No Admin" },
			]}
		>
			<FoundationBoard
				id="camadas"
				number="01"
				title="Uma informação dentro da outra."
				description="A página reúne a experiência. A superfície aproxima o que pertence ao mesmo assunto. Uma camada interna destaca um grupo ou controle."
			>
				<div className="rounded-2xl border border-border bg-background p-5 sm:rounded-3xl sm:p-10">
					<p className="mb-8 flex items-center gap-3 text-xs text-muted-foreground">
						<span className="font-mono text-brand-link">01</span>Página /
						contexto
					</p>
					<div className="rounded-2xl border border-border bg-card p-5 sm:p-8">
						<p className="mb-8 flex items-center gap-3 text-xs text-muted-foreground">
							<span className="font-mono text-brand-link">02</span>Superfície /
							assunto
						</p>
						<p className="font-display text-3xl sm:text-4xl">
							Um retorno para combinar.
						</p>
						<p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
							Mensagem e contato próximos. A informação de apoio encontra seu
							próprio lugar.
						</p>
						<div className="mt-8 rounded-xl bg-secondary p-5 sm:p-8">
							<p className="mb-4 flex items-center gap-3 text-xs text-muted-foreground">
								<span className="font-mono text-brand-link">03</span>Camada
								interna / agrupamento
							</p>
							<p className="text-sm font-semibold">Contato para retorno</p>
							<p className="mt-2 text-sm text-muted-foreground">
								Nome e telefone pertencem ao mesmo grupo.
							</p>
						</div>
					</div>
				</div>
				<p className="mt-4 text-xs leading-relaxed text-muted-foreground">
					Diagrama de camadas com as superfícies do tema atual da Central.
				</p>
			</FoundationBoard>
			<FoundationBoard
				id="espaco"
				number="02"
				title="Mais perto quando pertence. Mais espaço quando muda."
				description="Distâncias menores conectam rótulo e conteúdo. Distâncias maiores anunciam um novo assunto. A escala ajuda a manter esse ritmo."
			>
				<div className="overflow-hidden rounded-2xl bg-identity-teal p-6 text-identity-cream sm:rounded-3xl sm:p-10">
					<p className="font-display text-4xl leading-tight sm:text-6xl">
						O espaço também
						<br />
						faz parte da leitura.
					</p>
					<div className="mt-10 flex flex-wrap items-end gap-7 sm:gap-10">
						{[
							{ value: 4, width: "w-1" },
							{ value: 8, width: "w-2" },
							{ value: 12, width: "w-3" },
							{ value: 16, width: "w-4" },
							{ value: 24, width: "w-6" },
							{ value: 32, width: "w-8" },
							{ value: 48, width: "w-12" },
						].map((space) => (
							<div key={space.value}>
								<div
									className={`h-16 bg-identity-sage ${space.width}`}
									aria-hidden="true"
								/>
								<p className="mt-4 font-mono text-xs">{space.value} px</p>
							</div>
						))}
					</div>
				</div>
				<TechnicalDetails title="Ver critérios de composição">
					<ul className="list-disc space-y-3 pl-5">
						<li>
							Escala de referência: 4, 8, 12, 16, 24, 32 e 48 px. As barras
							mostram essas larguras em pixels CSS.
						</li>
						<li>
							Alinhar títulos, mensagens e ações para manter um caminho de
							leitura.
						</li>
						<li>
							Agrupar por proximidade e superfície; usar bordas para limites que
							precisam ser reconhecidos.
						</li>
						<li>
							No celular, empilhar os grupos sem perder a ordem do conteúdo. A
							densidade depende da tarefa, não de uma medida única para todos os
							apps.
						</li>
					</ul>
				</TechnicalDetails>
			</FoundationBoard>
			<FoundationBoard
				id="operacao"
				number="03"
				title="Uma visão, diferentes níveis de atenção."
				description="No Admin, os indicadores abrem a leitura. A faixa de pendências tem seu próprio lugar. A evolução e a situação formam um segundo nível de consulta."
			>
				<ApplicationPlate application={SystemApplications[2]} />
			</FoundationBoard>
		</FoundationLayout>
	);
}
