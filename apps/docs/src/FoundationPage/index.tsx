import { useEffect, useState, useSyncExternalStore } from "react";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";
import { getTheme, subscribeTheme } from "../theme";

const Colors = [
	["background", "Fundo"],
	["card", "Superfície"],
	["foreground", "Texto"],
	["muted-foreground", "Texto secundário"],
	["primary", "Ação"],
	["secondary", "Superfície secundária"],
	["border", "Borda"],
];
function FoundationPage() {
	const theme = useSyncExternalStore(subscribeTheme, getTheme);
	const [values, setValues] = useState<Record<string, string>>({});
	useEffect(() => {
		const root = document.querySelector(`:root[data-docs-theme="${theme}"]`);
		if (!root) return;
		const css = getComputedStyle(root);
		setValues(
			Object.fromEntries(
				Colors.map(([token]) => [
					token,
					css.getPropertyValue(`--${token}`).trim(),
				]),
			),
		);
	}, [theme]);
	return (
		<DocPage
			category="Foundations"
			title="Fundamentos em uso"
			description="A linguagem da interface atual, vinculada ao CSS compartilhado. Valores computados do tema ativo; o tema escuro é uma extensão local do portal."
			sections={[
				{
					id: "cores",
					title: "Cores",
					content: (
						<>
							<div className="docs-table">
								<table>
									<thead>
										<tr>
											<th>Amostra</th>
											<th>Uso</th>
											<th>Token CSS</th>
											<th>Valor atual</th>
										</tr>
									</thead>
									<tbody>
										{Colors.map(([token, label]) => (
											<tr key={token}>
												<td>
													<span className="docs-swatch" data-token={token} />
												</td>
												<th>{label}</th>
												<td>
													<code>--{token}</code>
												</td>
												<td>
													<code>{values[token] ?? "Lendo CSS…"}</code>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
							<p>
								Os valores acima são lidos das propriedades computadas do tema.
								No tema escuro, superfícies e texto recebem valores próprios do
								portal. Ação coral usa texto grafite. Verde identifica
								confirmação; vermelho, erro. As cores do estudo de marca não
								substituem estes valores.
							</p>
						</>
					),
				},
				{
					id: "tipografia",
					title: "Tipografia",
					content: (
						<>
							<p className="docs-type-sample">Contexto para quem entrega.</p>
							<p>
								Manrope Variable, carregada localmente por{" "}
								<code>@chama/ui/styles.css</code>, com fallback Manrope,
								system-ui e sans-serif.
							</p>
							<div className="docs-table">
								<table>
									<thead>
										<tr>
											<th>Estilo base</th>
											<th>Tamanho</th>
											<th>Observação</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<th>Corpo</th>
											<td>16 px</td>
											<td>Entrelinha 1,5</td>
										</tr>
										<tr>
											<th>h1</th>
											<td>28 px / 24 px no mobile</td>
											<td>Peso 700; entrelinha 1,3</td>
										</tr>
										<tr>
											<th>h2 / h3</th>
											<td>18 px / 16 px</td>
											<td>Regras globais; composições podem sobrescrever</td>
										</tr>
									</tbody>
								</table>
							</div>
						</>
					),
				},
				{
					id: "espaco",
					title: "Espaçamento",
					content: (
						<>
							<p>
								O DESIGN.md registra a escala 4 / 8 / 12 / 16 / 24 / 32 / 48 px.
								Ela orienta composição; não existe uma família de variáveis CSS
								próprias de espaçamento com esses nomes.
							</p>
							<div className="docs-space-scale">
								{[4, 8, 12, 16, 24, 32, 48].map((value) => (
									<div key={value}>
										<span data-space={value} />
										<code>{value} px</code>
									</div>
								))}
							</div>
							<p>
								O tema declara <code>--radius: 0.75rem</code>, mas o Button tem
								regra efetiva de 10 px e altura mínima de 44 px. Documentar o
								resultado renderizado evita confundir token com aplicação.
							</p>
						</>
					),
				},
				{
					id: "interacao",
					title: "Foco e movimento",
					content: (
						<>
							<p>
								O foco global usa contorno de 2 px em #9b402f com afastamento de
								4 px. Button também possui ring de foco e escala 0,98 ao
								pressionar. A transição do botão é de 120 ms.
							</p>
							<p>
								O CSS compartilhado reduz animações e transições quando{" "}
								<code>prefers-reduced-motion: reduce</code> está ativo. O portal
								oferece claro e escuro pelo switch do cabeçalho e salva a
								preferência neste navegador. Os três apps de produto continuam
								com a implementação de tema documentada em sua revisão. O foco
								usa coral claro no tema escuro.
							</p>
							<a href={`${SOURCE}packages/ui/src/styles.css`}>
								Consultar estilos compartilhados ↗
							</a>{" "}
							·{" "}
							<a href={`${SOURCE}docs/design/README.md`}>
								Consultar direção visual ↗
							</a>
						</>
					),
				},
			]}
		/>
	);
}
export { FoundationPage };
