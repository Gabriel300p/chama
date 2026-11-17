import fontCss from "@chama/assets/fonts.css?raw";
import themeCss from "@chama/ui/brand-theme.css?raw";
import { Button } from "@chama/ui/button";
import {
	TokenLabels as labels,
	TokenRoles as roles,
	tokenVariable as variable,
} from "./theme-tokens";
import { useThemeTokens } from "./useThemeTokens";

function saveFile(content: string, type: string, name: string) {
	const url = URL.createObjectURL(new Blob([content], { type }));
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function ThemeTokens() {
	const { theme, values } = useThemeTokens();
	return (
		<>
			<p>
				Valores computados do tema{" "}
				<strong>{theme === "dark" ? "escuro" : "claro"}</strong>. Alterne o tema
				no cabeçalho para comparar.
			</p>
			<section
				className="docs-table docs-token-table"
				aria-label="Tabela de tokens do tema"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: scrolling token values must be reachable by keyboard on mobile.
				tabIndex={0}
			>
				<table>
					<thead>
						<tr>
							<th>Amostra</th>
							<th>Papel</th>
							<th>Token CSS</th>
							<th>Valor</th>
						</tr>
					</thead>
					<tbody>
						{roles.map((role) => (
							<tr key={role}>
								<td>
									<span
										className="theme-token-swatch"
										style={{ background: `var(${variable(role)})` }}
									/>
								</td>
								<th scope="row">{labels[role]}</th>
								<td>
									<code>{variable(role)}</code>
								</td>
								<td>
									<code>{values[role] ?? "…"}</code>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
			<p>
				Para usar o CSS baixado fora do monorepo, coloque-o junto de uma pasta{" "}
				<code>fonts/</code> com os arquivos WOFF2 do kit. No monorepo, prefira o
				import da biblioteca.
			</p>
			<div className="docs-export-row">
				<Button
					type="button"
					onClick={() =>
						saveFile(
							JSON.stringify(
								{
									version: "1.0.0",
									mode: theme,
									scope: "Tema opcional da biblioteca Chama; ativo na Central",
									roles: values,
								},
								null,
								2,
							),
							"application/json",
							`chama-ui-${theme}.json`,
						)
					}
				>
					Baixar tokens do tema · JSON
				</Button>
				<Button
					variant="outline"
					type="button"
					onClick={() =>
						saveFile(
							themeCss.replace(
								'@import "@chama/assets/fonts.css";',
								fontCss.replaceAll("./fonts/", "fonts/"),
							),
							"text/css",
							"chama-brand-theme.css",
						)
					}
				>
					Baixar tema completo · CSS
				</Button>
			</div>
		</>
	);
}
