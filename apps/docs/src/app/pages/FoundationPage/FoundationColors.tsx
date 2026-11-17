import { Button } from "@chama/ui/button";
import { Link } from "@tanstack/react-router";
import { ThemeTokens } from "../../../shared/components/ThemeTokens";
import { setTheme } from "../../../shared/components/theme";
import { useThemeTokens } from "../../../shared/components/useThemeTokens";
import { FoundationBoard } from "./FoundationBoard";
import { FoundationLayout } from "./FoundationLayout";
import { PaletteBoard } from "./PaletteBoard";
import { TechnicalDetails } from "./TechnicalDetails";
import { TokenSwatches } from "./TokenSwatches";

export function FoundationColors() {
	const { theme } = useThemeTokens();
	return (
		<FoundationLayout
			label="Cor"
			title="Cores do sistema"
			description="A paleta de identidade, as superfícies neutras e as cores funcionais. Cada amostra apresenta seu valor e o papel que ocupa na interface."
		>
			<FoundationBoard
				id="paleta"
				number="01"
				title="Paleta de identidade"
				description="As seis cores que conectam o sistema à marca. Laranja traz ênfase; teal, sálvia, creme, slate e navy compõem o apoio."
			>
				<PaletteBoard />
				<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
					A assinatura e suas regras de aplicação estão em{" "}
					<Link
						to="/brand/identidade"
						hash="cores"
						className="text-brand-link underline underline-offset-4"
					>
						Marca
					</Link>
					. Aqui, as cores são lidas junto de suas funções de interface.
				</p>
			</FoundationBoard>
			<FoundationBoard
				id="neutros"
				number="02"
				title="Neutros e superfícies"
				description="Fundo, superfície e elevação separam camadas. Texto principal e secundário criam hierarquia. Divisórias e limites têm intensidades próprias."
			>
				<div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-secondary px-4 py-3">
					<p className="text-sm">
						Valores do tema{" "}
						<strong>{theme === "dark" ? "escuro" : "claro"}</strong> da Central
					</p>
					<button
						type="button"
						onClick={() => setTheme(theme === "light" ? "dark" : "light")}
						className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-link underline underline-offset-4"
					>
						Comparar com o tema {theme === "light" ? "escuro" : "claro"} →
					</button>
				</div>
				<TokenSwatches
					roles={[
						"background",
						"surface",
						"surfaceRaised",
						"borderSubtle",
						"textPrimary",
						"textSecondary",
						"borderControl",
					]}
				/>
			</FoundationBoard>
			<FoundationBoard
				id="acoes"
				number="03"
				title="Ação, foco e indisponibilidade"
				description="A cor principal responde à interação. Hover e pressionado têm valores próprios; foco identifica o controle ativo. O estado indisponível mantém o rótulo legível."
			>
				<TokenSwatches
					roles={[
						"actionBackground",
						"actionHover",
						"actionPressed",
						"actionText",
						"focus",
						"link",
						"disabledBackground",
						"disabledText",
					]}
				/>
				<div className="mt-5 grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-3">
					<div>
						<p className="mb-3 text-xs text-muted-foreground">
							Ação / botão real
						</p>
						<Button
							type="button"
							onClick={() => setTheme(theme === "light" ? "dark" : "light")}
						>
							Alternar tema
						</Button>
					</div>
					<div>
						<p className="mb-3 text-xs text-muted-foreground">Foco / use Tab</p>
						<a
							href="#semantica"
							className="inline-flex min-h-12 items-center rounded-lg border border-border px-4 text-sm font-semibold"
						>
							Ver cores de estado
						</a>
					</div>
					<div>
						<p className="mb-3 text-xs text-muted-foreground">Indisponível</p>
						<Button type="button" disabled>
							Continuar
						</Button>
					</div>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="semantica"
				number="04"
				title="Cores de estado e apoio"
				description="Sucesso, atenção, erro e informação têm significados distintos. Texto e ícone completam o sinal. Teal é apoio visual; seu papel é independente da confirmação de uma ação."
			>
				<TokenSwatches
					roles={[
						"success",
						"warning",
						"error",
						"info",
						"supportBackground",
						"supportText",
					]}
				/>
				<div className="mt-5 grid gap-4 sm:grid-cols-2">
					<p className="rounded-lg border border-border bg-card p-4 text-sm text-(--chama-ui-success)">
						✓ Sucesso · ação concluída
					</p>
					<p className="rounded-lg border border-border bg-card p-4 text-sm text-(--chama-ui-warning)">
						! Atenção · algo precisa de revisão
					</p>
					<p className="rounded-lg border border-border bg-card p-4 text-sm text-(--chama-ui-error)">
						× Erro · corrija para continuar
					</p>
					<p className="rounded-lg border border-border bg-card p-4 text-sm text-(--chama-ui-info)">
						i Informação · contexto para seguir
					</p>
				</div>
			</FoundationBoard>
			<FoundationBoard
				id="contraste"
				number="05"
				title="Combinações e contraste"
				description="Cor de fundo e cor de texto formam um par. Contraste é verificado na combinação e no estado do controle."
			>
				<div className="grid overflow-hidden rounded-xl sm:grid-cols-3">
					<div className="bg-identity-orange p-6 text-identity-navy">
						<p className="font-display text-5xl">Aa</p>
						<p className="mt-5 text-sm">Navy sobre laranja</p>
					</div>
					<div className="bg-identity-teal p-6 text-identity-cream">
						<p className="font-display text-5xl">Aa</p>
						<p className="mt-5 text-sm">Creme sobre teal</p>
					</div>
					<div className="bg-identity-cream p-6 text-identity-teal">
						<p className="font-display text-5xl">Aa</p>
						<p className="mt-5 text-sm">Teal sobre creme</p>
					</div>
				</div>
				<p className="mt-5 text-sm leading-relaxed text-muted-foreground">
					Referência de leitura: 4,5:1 para texto comum e 3:1 para indicadores
					essenciais de controles. O foco permanece visível, e mensagens de
					estado combinam cor e conteúdo.
				</p>
				<TechnicalDetails title="Consultar tokens e exportações">
					<p className="mb-5">
						O JSON contém os valores computados do tema atual da Central. O CSS
						exportado corresponde à base reutilizável da biblioteca.
					</p>
					<div className="docs-section border-0 p-0">
						<ThemeTokens />
					</div>
				</TechnicalDetails>
			</FoundationBoard>
		</FoundationLayout>
	);
}
