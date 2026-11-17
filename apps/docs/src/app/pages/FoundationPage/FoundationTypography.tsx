import { cn } from "@chama/ui/utils";
import { Link } from "@tanstack/react-router";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { TypeBoard } from "./TypeBoard";

export function FoundationTypography() {
	return (
		<FoundationLayout
			label="Tipografia"
			title="Tipografia"
			description="Duas famílias, papéis complementares. Caracteres, pesos e tamanhos mostram como o sistema constrói hierarquia e mantém a leitura consistente."
		>
			<FoundationBoard
				id="familias"
				number="01"
				title="Famílias e caracteres"
				description="Bricolage Grotesque nos títulos. Manrope na leitura e nos controles. As amostras incluem letras, acentos do português, números e pontuação."
			>
				<TypeBoard />
			</FoundationBoard>
			<FoundationBoard
				id="pesos"
				number="02"
				title="Pesos e ênfase"
				description="O peso muda a importância percebida sem exigir uma nova cor. O sistema usa pesos regulares para leitura e pesos mais fortes para rótulos e ações."
			>
				<div className="grid gap-5 lg:grid-cols-2">
					<section
						className="rounded-xl border border-border bg-card p-5 sm:p-8"
						aria-label="Pesos de Manrope"
					>
						<h3 className="mb-6 text-lg">Manrope</h3>
						<div className="divide-y divide-border">
							{[
								{ weight: "400", name: "Regular", className: "font-normal" },
								{ weight: "500", name: "Medium", className: "font-medium" },
								{ weight: "600", name: "Semibold", className: "font-semibold" },
								{ weight: "700", name: "Bold", className: "font-bold" },
							].map((sample) => (
								<div key={sample.weight} className="py-4">
									<p className="mb-2 text-xs text-muted-foreground">
										{sample.name} / {sample.weight}
									</p>
									<p
										className={`font-sans text-xl sm:text-2xl ${sample.className}`}
									>
										O contexto por perto.
									</p>
								</div>
							))}
						</div>
					</section>
					<section
						className="rounded-xl border border-border bg-card p-5 sm:p-8"
						aria-label="Pesos de Bricolage Grotesque"
					>
						<h3 className="mb-6 text-lg">Bricolage Grotesque</h3>
						<div className="divide-y divide-border">
							{[
								{ weight: "400", name: "Regular", className: "font-normal" },
								{
									weight: "550",
									name: "Título da Central",
									className: "font-brand-heading",
								},
								{ weight: "600", name: "Semibold", className: "font-semibold" },
								{ weight: "700", name: "Bold", className: "font-bold" },
							].map((sample) => (
								<div key={sample.weight} className="py-4">
									<p className="mb-2 text-xs text-muted-foreground">
										{sample.name} / {sample.weight}
									</p>
									<p
										className={`font-display text-xl sm:text-2xl ${sample.className}`}
									>
										O contexto por perto.
									</p>
								</div>
							))}
						</div>
					</section>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="escala"
				number="03"
				title="Escala tipográfica"
				description="Os tamanhos estão demonstrados em pixels CSS reais. Títulos usam Bricolage Grotesque; texto, rótulos e notas usam Manrope."
			>
				<div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
					{[
						{
							name: "Título amplo",
							metrics: "42 px / 50,4 px · 550",
							value: "Visão geral",
							className:
								"font-display font-brand-heading text-[42px] leading-[1.2]",
						},
						{
							name: "Título compacto",
							metrics: "28 px / 33,6 px · 550",
							value: "Visão geral",
							className:
								"font-display font-brand-heading text-[28px] leading-[1.2]",
						},
						{
							name: "Seção",
							metrics: "22 px / 29,7 px · 550",
							value: "Contato para retorno",
							className:
								"font-display font-brand-heading text-[22px] leading-[1.35]",
						},
						{
							name: "Leitura",
							metrics: "16 px / 24 px · 400",
							value: "Uma mensagem clara ajuda a entender o próximo passo.",
							className: "font-sans text-base leading-6 font-normal",
						},
						{
							name: "Rótulo",
							metrics: "14 px / 20 px · 600",
							value: "Telefone com DDD",
							className: "font-sans text-sm leading-5 font-semibold",
						},
						{
							name: "Nota",
							metrics: "12 px / 18 px · 400",
							value: "Informação complementar, próxima do conteúdo.",
							className: "font-sans text-xs leading-[18px] font-normal",
						},
					].map((sample) => (
						<div
							key={sample.name}
							className="grid items-center gap-4 p-5 sm:grid-cols-3 sm:p-6"
						>
							<div>
								<p className="text-sm font-semibold">{sample.name}</p>
								<p className="mt-2 font-mono text-xs text-muted-foreground">
									{sample.metrics}
								</p>
							</div>
							<p
								className={cn(
									"min-w-0 break-words sm:col-span-2",
									sample.className,
								)}
							>
								{sample.value}
							</p>
						</div>
					))}
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="leitura"
				number="04"
				title="Entrelinha, alinhamento e números"
				description="O ritmo vertical mantém linhas distintas. Números tabulares ajudam a comparar valores sem fazer as colunas se deslocarem."
			>
				<div className="grid gap-5 lg:grid-cols-2">
					<section
						className="rounded-xl border border-border bg-card p-5 sm:p-8"
						aria-label="Entrelinha de leitura"
					>
						<p className="mb-5 text-xs font-semibold text-muted-foreground">
							Manrope · 16 / 24 px
						</p>
						<p className="max-w-prose text-base leading-6">
							Uma interface reúne títulos, mensagens e informações de apoio. A
							entrelinha de 24 pixels dá ritmo ao texto de 16 pixels e mantém
							cada linha reconhecível. A largura acompanha a leitura, com espaço
							para acentos e mensagens longas.
						</p>
					</section>
					<section
						className="rounded-xl border border-border bg-card p-5 sm:p-8"
						aria-label="Números tabulares"
					>
						<p className="mb-5 text-xs font-semibold text-muted-foreground">
							Manrope · números tabulares
						</p>
						<dl className="space-y-4 text-base tabular-nums">
							{[
								["Referência", "1042"],
								["Tempo", "12 min"],
								["Horário", "09:42"],
								["Quantidade", "128"],
							].map(([label, value]) => (
								<div
									key={label}
									className="flex items-baseline justify-between gap-6 border-b border-border pb-3"
								>
									<dt className="text-sm text-muted-foreground">{label}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
					</section>
				</div>
				<Link
					to="/brand/identidade"
					hash="tipografia"
					className="mt-5 inline-flex min-h-11 items-center text-sm text-brand-link underline underline-offset-4"
				>
					Arquivos e licenças das famílias →
				</Link>
			</FoundationBoard>
		</FoundationLayout>
	);
}
