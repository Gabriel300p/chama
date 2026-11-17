import fontCss from "@chama/assets/fonts.css?raw";
import reference from "@chama/assets/tokens/ui-dark.json";
import themeCss from "@chama/ui/brand-theme.css?raw";
import { Button } from "@chama/ui/button";
import { useEffect, useState, useSyncExternalStore } from "react";
import { getTheme, subscribeTheme } from "../theme";

const labels: Record<string, string> = {
	background: "Fundo",
	surface: "Superfície",
	surfaceRaised: "Elevação",
	textPrimary: "Texto principal",
	textSecondary: "Texto secundário",
	borderSubtle: "Borda de superfície",
	borderControl: "Borda de controle",
	actionBackground: "Ação principal",
	actionText: "Texto na ação",
	actionHover: "Ação · hover",
	actionPressed: "Ação · pressionada",
	focus: "Foco",
	supportBackground: "Apoio · fundo",
	supportText: "Apoio · texto",
	disabledBackground: "Desabilitado · fundo",
	disabledText: "Desabilitado · texto",
	success: "Sucesso",
	warning: "Atenção",
	error: "Erro",
	info: "Informação",
	link: "Link",
};
const roles = [...Object.keys(reference.roles), "link"];
const variable = (role: string) =>
	`--chama-ui-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
function saveFile(content: string, type: string, name: string) {
	const url = URL.createObjectURL(new Blob([content], { type }));
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function ThemeTokens() {
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	const [values, setValues] = useState<Record<string, string>>({});
	useEffect(() => {
		const root = document.querySelector(`[data-chama-theme="${theme}"]`);
		if (!root) return;
		const style = getComputedStyle(root);
		setValues(
			Object.fromEntries(
				roles.map((role) => [
					role,
					style.getPropertyValue(variable(role)).trim(),
				]),
			),
		);
	}, [theme]);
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
