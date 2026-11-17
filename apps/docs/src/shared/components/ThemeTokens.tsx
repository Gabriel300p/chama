import fontCss from "@chama/assets/fonts.css?raw";
import reference from "@chama/assets/tokens/ui-dark.json";
import themeCss from "@chama/ui/brand-theme.css?raw";
import { Button } from "@chama/ui/button";
import { useEffect, useState, useSyncExternalStore } from "react";
import { getTheme, subscribeTheme } from "./theme";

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
				className={
					"docs-table docs-token-table [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal overflow-auto max-w-full [&_table]:min-w-162.5 [&_code]:whitespace-nowrap"
				}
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
										className={
											"theme-token-swatch block w-7 h-7 rounded-full border border-solid border-(--chama-ui-border-control)"
										}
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
			<div
				className={
					'docs-export-row flex gap-3 flex-wrap mt-6 [&_[data-slot="button"]]:whitespace-normal max-650:flex-col'
				}
			>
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
