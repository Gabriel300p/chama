import {
	ArrowRight,
	ChatCircleDots,
	CheckCircle,
	Clock,
	Phone,
	Storefront,
} from "@phosphor-icons/react";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { TechnicalDetails } from "./TechnicalDetails";

const examples = [
	{ Icon: Storefront, label: "Loja", meaning: "Reconhecer quem chamou." },
	{
		Icon: ChatCircleDots,
		label: "Mensagem",
		meaning: "Encontrar o assunto da conversa.",
	},
	{ Icon: Phone, label: "Retornar", meaning: "Identificar a ação de ligar." },
	{
		Icon: CheckCircle,
		label: "Confirmação",
		meaning: "Reconhecer o atendimento confirmado.",
	},
	{ Icon: Clock, label: "Espera", meaning: "Ler o tempo junto do contexto." },
	{
		Icon: ArrowRight,
		label: "Continuidade",
		meaning: "Antecipar o próximo passo.",
	},
];

export function FoundationIconography() {
	return (
		<FoundationLayout
			label="Iconografia"
			title="Iconografia"
			description="Ícones ajudam a percorrer a interface e distinguir participantes, ações e estados. O texto mantém o significado explícito."
		>
			<FoundationBoard
				id="familia"
				number="01"
				title="Uma família, diferentes papéis."
				description="Uma seleção de Phosphor Icons usada na linguagem do Chama. As amostras ampliadas revelam o traço; na interface, o tamanho acompanha o texto e o controle."
			>
				<div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-identity-cream text-identity-teal sm:grid-cols-3 sm:rounded-3xl">
					{examples.map(({ Icon, label, meaning }) => (
						<div
							key={label}
							className="flex min-h-52 flex-col items-start justify-between border-b border-r border-identity-teal/20 p-5 sm:min-h-64 sm:p-8"
						>
							<Icon size={48} weight="regular" aria-hidden="true" />
							<div>
								<p className="mt-8 text-sm font-semibold">{label}</p>
								<p className="mt-2 text-xs leading-relaxed">{meaning}</p>
							</div>
						</div>
					))}
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="tamanhos"
				number="02"
				title="Tamanhos e área de interação"
				description="O desenho acompanha o texto. Sua dimensão e a área clicável são medidas distintas: um ícone pequeno pode ocupar um controle confortável."
			>
				<div className="grid grid-cols-2 gap-5 rounded-xl border border-border bg-card p-6 sm:grid-cols-4 sm:p-8">
					{[16, 20, 24, 32].map((size) => (
						<div key={size}>
							<div className="flex h-16 items-center">
								<Phone size={size} weight="regular" aria-hidden="true" />
							</div>
							<p className="mt-3 font-mono text-xs">{size} px</p>
						</div>
					))}
				</div>
				<div className="mt-5 grid gap-5 rounded-xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
					<div>
						<p className="mb-5 text-xs text-muted-foreground">
							Traço / regular
						</p>
						<div className="flex flex-wrap items-center gap-6">
							<Phone size={32} weight="regular" aria-hidden="true" />
							<Clock size={32} weight="regular" aria-hidden="true" />
							<CheckCircle size={32} weight="regular" aria-hidden="true" />
						</div>
					</div>
					<div>
						<p className="mb-5 text-xs text-muted-foreground">
							Área de controle / 48 × 48 px
						</p>
						<a
							href="#contexto"
							aria-label="Ver critérios de iconografia"
							className="inline-flex size-12 items-center justify-center rounded-lg border border-(--chama-ui-border-control) bg-secondary"
						>
							<ArrowRight size={20} aria-hidden="true" />
						</a>
					</div>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="contexto"
				number="03"
				title="O ícone aponta. O texto explica."
				description="Uma seta acompanha a ação. Um relógio acompanha a espera. A confirmação tem símbolo e palavra; o significado permanece além da cor."
			>
				<div className="grid gap-8 rounded-2xl border border-border bg-card p-6 sm:rounded-3xl sm:p-10 lg:grid-cols-3">
					<div>
						<span className="text-xs text-muted-foreground">Participante</span>
						<p className="mt-6 flex items-center gap-3 text-lg font-semibold">
							<Storefront size={24} aria-hidden="true" />Z Deli
						</p>
					</div>
					<div>
						<span className="text-xs text-muted-foreground">Tempo</span>
						<p className="mt-6 flex items-center gap-3 text-sm">
							<Clock size={24} aria-hidden="true" />
							Aguardando há 12 min
						</p>
					</div>
					<div>
						<span className="text-xs text-muted-foreground">Estado</span>
						<p className="mt-6 flex items-center gap-3 text-sm">
							<CheckCircle size={24} aria-hidden="true" />
							Conversa confirmada
						</p>
					</div>
				</div>
				<TechnicalDetails title="Ver critérios de uso e acessibilidade">
					<ul className="list-disc space-y-3 pl-5">
						<li>
							Manter uma família visual consistente; os exemplos desta prancha
							usam traço regular.
						</li>
						<li>
							Ícones que acompanham um rótulo são decorativos para tecnologias
							assistivas.
						</li>
						<li>
							Uma ação apenas com ícone precisa de nome acessível e foco
							visível.
						</li>
						<li>
							Área de interação e tamanho do desenho são medidas distintas. O
							desenho não precisa preencher o alvo de toque.
						</li>
					</ul>
				</TechnicalDetails>
			</FoundationBoard>
		</FoundationLayout>
	);
}
