import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { TokenSwatches } from "./TokenSwatches";

export function FoundationComposition() {
	return (
		<FoundationLayout
			label="Composição"
			title="Espaço e superfícies"
			description="Uma escala de distâncias, raios e camadas. As medidas tornam a relação entre elementos previsível e ajudam a organizar a leitura."
		>
			<FoundationBoard
				id="espaco"
				number="01"
				title="Escala de espaçamento"
				description="A escala de referência parte de 4 px. As amostras mostram a distância real entre dois elementos de 24 px, sem ampliar a medida."
			>
				<div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
					{[
						{ value: 4, gap: "gap-1" },
						{ value: 8, gap: "gap-2" },
						{ value: 12, gap: "gap-3" },
						{ value: 16, gap: "gap-4" },
						{ value: 24, gap: "gap-6" },
						{ value: 32, gap: "gap-8" },
						{ value: 48, gap: "gap-12" },
					].map((space) => (
						<div
							key={space.value}
							className="grid grid-cols-3 items-center gap-5 p-5"
						>
							<p className="font-mono text-sm">{space.value} px</p>
							<div
								className={`col-span-2 flex items-center ${space.gap}`}
								aria-hidden="true"
							>
								<span className="size-6 shrink-0 rounded-sm bg-identity-teal" />
								<span className="size-6 shrink-0 rounded-sm bg-identity-sage" />
							</div>
						</div>
					))}
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="proximidade"
				number="02"
				title="Proximidade e alinhamento"
				description="Distâncias menores unem conteúdo relacionado. Um intervalo maior separa o próximo grupo; um mesmo eixo mantém os elementos alinhados."
			>
				<div className="grid gap-6 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
					<div>
						<p className="mb-6 text-xs text-muted-foreground">
							Dentro do grupo / 8 px
						</p>
						<div className="flex flex-col gap-2">
							<div className="h-4 w-24 rounded bg-identity-sage" />
							<div className="h-12 w-full rounded-lg bg-secondary" />
							<div className="h-3 w-36 rounded bg-identity-sage" />
						</div>
					</div>
					<div>
						<p className="mb-6 text-xs text-muted-foreground">
							Entre grupos / 24 px
						</p>
						<div className="flex flex-col gap-6">
							<div className="h-12 rounded-lg bg-secondary" />
							<div className="h-12 rounded-lg bg-secondary" />
						</div>
					</div>
				</div>
				<div className="mt-5 rounded-xl border border-border bg-card p-6">
					<p className="mb-5 text-xs text-muted-foreground">
						Grid / distribuição proporcional
					</p>
					<div className="grid grid-cols-4 gap-2 sm:grid-cols-12">
						{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((column) => (
							<div
								key={column}
								className="flex h-20 items-end justify-center rounded bg-identity-sage pb-3 font-mono text-xs text-identity-navy"
							>
								{column}
							</div>
						))}
					</div>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="raios"
				number="03"
				title="Raios"
				description="A curvatura acompanha o tamanho e o papel do elemento. As amostras apresentam raios de 8, 12, 16 e 24 px."
			>
				<div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
					{[
						{ value: 8, radius: "rounded-lg" },
						{ value: 12, radius: "rounded-xl" },
						{ value: 16, radius: "rounded-2xl" },
						{ value: 24, radius: "rounded-3xl" },
					].map((radius) => (
						<div
							key={radius.value}
							className="rounded-xl border border-border bg-card p-5"
						>
							<div
								className={`h-28 border-2 border-identity-teal bg-identity-cream ${radius.radius}`}
								aria-hidden="true"
							/>
							<p className="mt-5 font-mono text-sm">{radius.value} px</p>
						</div>
					))}
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="camadas"
				number="04"
				title="Camadas e limites"
				description="Fundo, superfície e elevação se distinguem pela cor. Divisórias organizam; bordas de controle tornam o limite identificável."
			>
				<TokenSwatches
					roles={[
						"background",
						"surface",
						"surfaceRaised",
						"borderSubtle",
						"borderControl",
					]}
				/>
				<div className="mt-5 rounded-xl border border-border bg-background p-5 sm:p-8">
					<p className="mb-5 text-xs text-muted-foreground">01 / Fundo</p>
					<div className="rounded-xl border border-border bg-card p-5 sm:p-8">
						<p className="mb-5 text-xs text-muted-foreground">
							02 / Superfície
						</p>
						<div className="rounded-lg bg-secondary p-5">
							<p className="text-xs text-muted-foreground">03 / Elevação</p>
							<p className="mt-3 text-sm">
								O agrupamento permanece reconhecível nos dois temas.
							</p>
						</div>
					</div>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="medidas"
				number="05"
				title="Controles e foco"
				description="Na base reutilizável, controles têm altura mínima de 48 px e raio de 8 px. O foco acrescenta contorno de 2 px com afastamento de 3 px."
			>
				<div className="grid gap-8 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
					<div>
						<p className="mb-6 font-mono text-xs text-muted-foreground">
							Altura / 48 px · raio / 8 px
						</p>
						<a
							href="#espaco"
							className="inline-flex min-h-12 items-center rounded-lg border border-(--chama-ui-border-control) bg-secondary px-6 text-sm font-semibold"
						>
							Rever a escala
						</a>
					</div>
					<div>
						<p className="mb-6 font-mono text-xs text-muted-foreground">
							Foco / 2 px · afastamento / 3 px
						</p>
						<a
							href="#raios"
							className="inline-flex min-h-12 items-center rounded-lg bg-secondary px-6 text-sm font-semibold outline-2 outline-offset-[3px] outline-(--chama-ui-focus)"
						>
							Rever os raios
						</a>
					</div>
				</div>
			</FoundationBoard>
		</FoundationLayout>
	);
}
