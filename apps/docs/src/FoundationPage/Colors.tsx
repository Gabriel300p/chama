import { Button } from "@chama/ui/button";
import { Status } from "@chama/ui/status";
import { Link } from "@tanstack/react-router";
import { useSyncExternalStore } from "react";
import { ApplicationPlate } from "../SystemApplications/ApplicationPlate";
import { SystemApplications } from "../SystemApplications/content";
import { ThemeTokens } from "../ThemeTokens";
import { getTheme, setTheme, subscribeTheme } from "../theme";
import { BrandPalette } from "./content";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { PaletteBoard } from "./PaletteBoard";
import { TechnicalDetails } from "./TechnicalDetails";

export function FoundationColors() {
	const theme = useSyncExternalStore(
		subscribeTheme,
		getTheme,
		() => "light" as const,
	);
	return (
		<FoundationLayout
			title="Cor para chamar. Cor para orientar."
			description="A paleta dá presença à marca. Na interface, cada cor também ajuda a reconhecer uma ação, um estado ou uma camada."
			sections={[
				{ id: "paleta", label: "A paleta" },
				{ id: "temas", label: "Claro e escuro" },
				{ id: "aplicacao", label: "No produto" },
			]}
		>
			<FoundationBoard
				id="paleta"
				number="01"
				title="Energia, apoio e respiro."
				description="A identidade combina o laranja com uma base de apoio. As proporções desta prancha são uma composição da marca, não uma regra fixa para todas as telas."
			>
				<PaletteBoard />
				<TechnicalDetails title="Ver valores da paleta">
					<dl className="grid gap-5 sm:grid-cols-3">
						{BrandPalette.map((color) => (
							<div key={color.id}>
								<dt className="font-semibold text-foreground">{color.name}</dt>
								<dd className="mt-1 font-mono text-xs">{color.hex}</dd>
							</div>
						))}
					</dl>
					<p className="mt-5">
						Laranja-luz pertence ao desenho da chama. A paleta completa, as
						assinaturas e seus arquivos estão no{" "}
						<Link
							to="/brand/identidade"
							hash="cores"
							className="text-brand-link underline underline-offset-4"
						>
							guia da marca
						</Link>
						.
					</p>
				</TechnicalDetails>
			</FoundationBoard>
			<FoundationBoard
				id="temas"
				number="02"
				title="O significado continua."
				description="A Central tem temas claro e escuro. Fundo, superfície, ação e estado mantêm seus papéis, com valores adequados a cada fundo."
			>
				<div className="overflow-hidden rounded-2xl border border-border sm:rounded-3xl">
					<div className="grid bg-background p-6 text-foreground sm:p-10 lg:grid-cols-2 lg:gap-10">
						<div className="flex flex-col justify-between gap-8">
							<div>
								<p className="text-xs font-semibold uppercase tracking-widest">
									Central / Tema {theme === "dark" ? "escuro" : "claro"}
								</p>
								<p className="my-8 font-display text-4xl leading-tight sm:text-5xl">
									Mesma linguagem.
									<br />
									Outra luz.
								</p>
								<p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
									O fundo muda. O papel de cada elemento continua reconhecível.
								</p>
							</div>
							<button
								type="button"
								onClick={() => setTheme(theme === "light" ? "dark" : "light")}
								className="inline-flex min-h-12 w-fit items-center rounded-lg border border-border bg-secondary px-5 text-sm font-semibold"
							>
								Comparar com o tema {theme === "light" ? "escuro" : "claro"} →
							</button>
						</div>
						<div className="mt-8 rounded-2xl border border-border bg-card p-6 lg:mt-0 sm:p-8">
							<p className="font-display text-2xl text-editorial">
								O contexto por perto.
							</p>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								Mensagem, contato e próximo passo em uma mesma linguagem.
							</p>
							<div className="mt-6 rounded-lg bg-secondary p-4 text-sm">
								Uma camada para agrupar.
							</div>
							<Button asChild className="mt-6 w-full">
								<Link to="/components" hash="solicitar">
									Ver o sistema em uso
								</Link>
							</Button>
							<div className="mt-6 flex flex-wrap gap-x-4 gap-y-3 text-sm">
								<Status status="pending" />
								<Status status="attended" />
							</div>
						</div>
					</div>
				</div>
				<p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
					A prancha acompanha o tema real da Central. As capturas dos apps
					preservam suas cores originais.
				</p>
				<TechnicalDetails title="Ver tokens, contraste e exportações da Central">
					<p className="mb-4">
						Texto comum: contraste mínimo de 4,5:1. Controles e indicadores
						essenciais: 3:1. Estado combina cor, texto e ícone. A tabela abaixo
						acompanha o tema escolhido na Central. O JSON contém os valores
						computados; o CSS exportado corresponde ao tema base da biblioteca,
						sem os ajustes editoriais da Central.
					</p>
					<div className="docs-section border-0 p-0">
						<ThemeTokens />
					</div>
				</TechnicalDetails>
			</FoundationBoard>
			<FoundationBoard
				id="aplicacao"
				number="03"
				title="A função orienta a aplicação."
				description="Na Loja, o laranja escuro com texto creme dá ênfase à revisão. Cinzas diferentes separam página, card e campo; o foco torna o telefone ativo reconhecível."
			>
				<ApplicationPlate application={SystemApplications[0]} />
			</FoundationBoard>
		</FoundationLayout>
	);
}
