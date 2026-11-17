import { Link } from "@tanstack/react-router";
import { TypeScale } from "./content";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { TechnicalDetails } from "./TechnicalDetails";
import { TypeBoard } from "./TypeBoard";

export function FoundationTypography() {
	return (
		<FoundationLayout
			title="Uma voz próxima. Uma leitura clara."
			description="Bricolage Grotesque traz personalidade. Manrope mantém mensagens, rótulos e números fáceis de percorrer."
			sections={[
				{ id: "familias", label: "As duas vozes" },
				{ id: "hierarquia", label: "Hierarquia em uso" },
			]}
		>
			<FoundationBoard
				id="familias"
				number="01"
				title="Personalidade no título. Clareza na conversa."
				description="As amostras amplas apresentam o desenho das famílias. A escala de interface aparece na próxima prancha, com texto em tamanhos reais de leitura."
			>
				<TypeBoard />
				<TechnicalDetails title="Ver famílias, pesos e arquivos">
					<p>
						Bricolage Grotesque nos títulos da Central, com peso 550. Manrope no
						corpo e nos controles. As duas famílias têm arquivos variáveis
						locais; código e valores técnicos usam fonte monoespaçada.
					</p>
					<Link
						to="/brand/identidade"
						hash="tipografia"
						className="mt-3 inline-flex min-h-11 items-center text-brand-link underline underline-offset-4"
					>
						Consultar arquivos e licenças das fontes →
					</Link>
				</TechnicalDetails>
			</FoundationBoard>
			<FoundationBoard
				id="hierarquia"
				number="02"
				title="A diferença entre ver e entender."
				description="Um mesmo assunto, em níveis de leitura. O título orienta; a mensagem explica; rótulos e detalhes ajudam a agir."
			>
				<div className="grid overflow-hidden rounded-2xl border border-border bg-card sm:rounded-3xl lg:grid-cols-3">
					<div className="bg-identity-teal p-6 text-identity-cream sm:p-8">
						<p className="text-xs uppercase tracking-widest">
							Uma hierarquia de interface
						</p>
						<p className="mt-8 font-display text-4xl leading-tight">
							O essencial
							<br />
							vem primeiro.
						</p>
						<p className="mt-6 text-sm leading-relaxed">
							O tamanho da letra acompanha o papel da informação.
						</p>
					</div>
					<div className="divide-y divide-border p-6 sm:p-8 lg:col-span-2">
						<div className="pb-6">
							<span className="text-xs text-muted-foreground">
								Título · Bricolage Grotesque
							</span>
							<p className="mt-3 font-display font-brand-heading text-3xl leading-tight sm:text-4xl">
								Pedir retorno
							</p>
						</div>
						<div className="py-6">
							<span className="text-xs text-muted-foreground">
								Seção · Bricolage Grotesque
							</span>
							<p className="mt-3 font-display font-brand-heading text-[22px] leading-[1.35]">
								Contato para retorno
							</p>
						</div>
						<div className="py-6">
							<span className="text-xs text-muted-foreground">
								Mensagem · Manrope
							</span>
							<p className="mt-3 text-base leading-6">
								Pode me ligar para combinar a entrada lateral?
							</p>
						</div>
						<div className="flex flex-wrap justify-between gap-6 pt-6">
							<div>
								<span className="text-xs text-muted-foreground">
									Rótulo · Manrope
								</span>
								<p className="mt-3 text-sm font-semibold leading-5">
									Telefone com DDD
								</p>
							</div>
							<div>
								<span className="text-xs text-muted-foreground">
									Números · Manrope
								</span>
								<p className="mt-3 text-sm tabular-nums">
									Pedido 1042 · 12 min
								</p>
							</div>
						</div>
					</div>
				</div>
				<p className="mt-4 text-xs leading-relaxed text-muted-foreground">
					Amostras de composição da Central com conteúdo do Chama. Os apps
					ajustam a escala ao seu contexto.
				</p>
				<TechnicalDetails title="Ver medidas da escala de referência">
					<section
						className="overflow-x-auto"
						aria-label="Medidas tipográficas"
						// biome-ignore lint/a11y/noNoninteractiveTabindex: allow keyboard scrolling of the specification table.
						tabIndex={0}
					>
						<table className="w-full text-left text-xs">
							<caption className="mb-4 text-left text-sm">
								Escala de referência da Central
							</caption>
							<thead>
								<tr>
									{["Papel", "Família", "Tamanho", "Entrelinha", "Peso"].map(
										(label) => (
											<th
												key={label}
												scope="col"
												className="whitespace-nowrap border-b border-border p-3 font-semibold text-foreground"
											>
												{label}
											</th>
										),
									)}
								</tr>
							</thead>
							<tbody>
								{TypeScale.map((type) => (
									<tr key={type.role}>
										<th
											scope="row"
											className="border-b border-border p-3 text-foreground"
										>
											{type.role}
										</th>
										<td className="border-b border-border p-3">
											{type.family}
										</td>
										<td className="whitespace-nowrap border-b border-border p-3">
											{type.size}
										</td>
										<td className="border-b border-border p-3">
											{type.leading}
										</td>
										<td className="border-b border-border p-3">
											{type.weight}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</section>
				</TechnicalDetails>
			</FoundationBoard>
		</FoundationLayout>
	);
}
