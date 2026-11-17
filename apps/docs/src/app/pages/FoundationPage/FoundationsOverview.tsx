import {
	ChatCircleDots,
	CheckCircle,
	Clock,
	Phone,
	Storefront,
} from "@phosphor-icons/react";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { PaletteBoard } from "./PaletteBoard";
import { TokenSwatches } from "./TokenSwatches";

export function FoundationsOverview() {
	return (
		<FoundationLayout
			label="Visão geral"
			title="Design system"
			description="Os fundamentos visuais do Chama: cor, tipografia, espaço, superfícies, ícones e interação. Um sistema de decisões para construir interfaces consistentes."
		>
			<FoundationBoard
				id="cores"
				number="01"
				title="Cor"
				description="A paleta de identidade se conecta a cores funcionais. Neutros, ação e estados têm papéis próprios."
			>
				<PaletteBoard />
				<div className="mt-6">
					<TokenSwatches
						roles={[
							"background",
							"surface",
							"surfaceRaised",
							"textPrimary",
							"success",
							"warning",
							"error",
							"info",
						]}
					/>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="tipografia"
				number="02"
				title="Tipografia"
				description="Bricolage Grotesque para títulos. Manrope para texto, rótulos e números. Hierarquia por tamanho, peso e ritmo."
			>
				<div className="grid overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-2">
					<div className="border-b border-border p-6 lg:border-b-0 lg:border-r sm:p-8">
						<p className="text-xs text-muted-foreground">
							Bricolage Grotesque · 550
						</p>
						<p className="my-6 font-display font-brand-heading text-7xl text-editorial">
							Aa
						</p>
						<p className="font-display font-brand-heading text-3xl">
							Títulos com presença
						</p>
						<p className="mt-4 font-display text-xl">Áá Çç Ãã · 0123456789</p>
					</div>
					<div className="p-6 sm:p-8">
						<p className="text-xs text-muted-foreground">Manrope · 400 / 600</p>
						<p className="my-6 font-sans text-7xl text-editorial">Aa</p>
						<p className="text-base leading-6">
							Texto claro, com espaço para ler. A família mantém mensagens e
							detalhes reconhecíveis.
						</p>
						<p className="mt-5 text-sm font-semibold">Rótulos e ações</p>
						<p className="mt-4 text-base tabular-nums">1042 · 12 min · 09:42</p>
					</div>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="composicao"
				number="03"
				title="Espaço e superfícies"
				description="A escala de espaço organiza proximidade e separação. Raios e camadas mantêm a composição reconhecível."
			>
				<div className="grid gap-6 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
					<div>
						<p className="mb-6 text-xs text-muted-foreground">
							Espaçamento / pixels CSS
						</p>
						<div className="flex flex-wrap items-end gap-6">
							{[
								{ value: 4, width: "w-1" },
								{ value: 8, width: "w-2" },
								{ value: 16, width: "w-4" },
								{ value: 24, width: "w-6" },
								{ value: 32, width: "w-8" },
								{ value: 48, width: "w-12" },
							].map((space) => (
								<div key={space.value}>
									<div
										className={`h-14 bg-identity-teal ${space.width}`}
										aria-hidden="true"
									/>
									<p className="mt-3 font-mono text-xs">{space.value}</p>
								</div>
							))}
						</div>
					</div>
					<div>
						<p className="mb-6 text-xs text-muted-foreground">
							Superfície / agrupamento / controle
						</p>
						<div className="rounded-xl border border-border bg-background p-4">
							<div className="rounded-lg border border-border bg-card p-4">
								<div className="rounded-lg bg-secondary p-4 text-sm">
									Três níveis de informação
								</div>
							</div>
						</div>
					</div>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="icones"
				number="04"
				title="Ícones e estados"
				description="Uma família de ícones acompanha os significados. Rótulos e foco mantêm a interação clara."
			>
				<div className="grid grid-cols-2 gap-6 rounded-xl border border-border bg-card p-6 sm:grid-cols-5 sm:p-8">
					{[
						{ Icon: Storefront, label: "Participante" },
						{ Icon: ChatCircleDots, label: "Mensagem" },
						{ Icon: Phone, label: "Ação" },
						{ Icon: Clock, label: "Espera" },
						{ Icon: CheckCircle, label: "Confirmação" },
					].map(({ Icon, label }) => (
						<div key={label}>
							<Icon
								size={32}
								weight="regular"
								className="text-editorial"
								aria-hidden="true"
							/>
							<p className="mt-4 text-xs text-muted-foreground">{label}</p>
						</div>
					))}
				</div>
			</FoundationBoard>
		</FoundationLayout>
	);
}
