import { Link } from "@tanstack/react-router";
import story from "../../../../../../docs/presentation/story.json";
import { JourneyNotes, RepositoryUrl } from "../content";
import { CaseSectionHeading } from "./CaseSectionHeading";

export function ConstructionJourney() {
	return (
		<section
			id="construcao"
			aria-labelledby="construcao-title"
			className="scroll-mt-40 border-b border-border py-12 sm:py-16"
		>
			<CaseSectionHeading
				id="construcao-title"
				eyebrow="O percurso"
				title="O produto foi tomando forma a cada decisão."
			>
				<p>
					A entrega atual reúne o MVP e evoluções posteriores. Estes marcos
					mostram como a definição inicial se transformou em protótipo, sistema
					visual, serviço compartilhado e revisão das regras de negócio.
				</p>
			</CaseSectionHeading>
			<ol className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
				{story.steps.map((step, index) => (
					<li
						key={step.id}
						className="flex min-w-0 flex-col rounded-2xl bg-card p-6"
					>
						<p className="text-xs font-semibold text-editorial">
							{step.date} / 2026
						</p>
						<h3 className="mt-4 font-display text-xl font-semibold leading-snug">
							{step.title}
						</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							{JourneyNotes[index]}
						</p>
						<a
							href={`${RepositoryUrl}/commit/${step.commit}`}
							className="mt-auto inline-flex min-h-11 items-center pt-5 text-xs font-semibold text-brand-link underline underline-offset-4"
						>
							Ver alteração · {step.commit.slice(0, 7)} ↗
						</a>
					</li>
				))}
			</ol>
			<div className="mt-8 grid gap-6 rounded-2xl bg-secondary p-6 lg:grid-cols-2 sm:p-8">
				<div>
					<h3 className="font-display text-xl font-semibold">
						O recorte inicial
					</h3>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						Solicitação com referência do pedido, aviso simulado, confirmação de
						retorno, consulta e filtros no Admin. O desafio exigia mudanças
						funcionais compartilhadas entre os perfis.
					</p>
				</div>
				<div>
					<h3 className="font-display text-xl font-semibold">
						O que evoluiu depois
					</h3>
					<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
						Integração entre dispositivos, aprofundamento da Central e da marca,
						PWA e push opcional, decisão final da Loja, reabertura e
						refinamentos das interfaces.
					</p>
				</div>
			</div>
			<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
				Essa cronologia ajuda a explicar o que foi o primeiro MVP e o que foi
				acrescentado. As menções do briefing a duas horas de construção e sete
				dias corridos não comprovam o tempo total investido na versão atual.
			</p>
			<div className="mt-6 grid gap-3 rounded-2xl bg-card p-5 sm:grid-cols-2">
				<Link
					to="/apresentacao/primeira-versao"
					className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
				>
					Explorar a primeira versão · 12/11 →
				</Link>
				<div className="flex flex-wrap gap-x-5 gap-y-2">
					<Link
						to="/design/evolution/loja"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Evolução da Loja →
					</Link>
					<Link
						to="/design/evolution/admin"
						className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Evolução do Admin →
					</Link>
				</div>
			</div>
			<Link
				to="/apresentacao/processo"
				className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-link underline underline-offset-4"
			>
				Abrir o percurso com as conversas e evidências →
			</Link>
		</section>
	);
}
