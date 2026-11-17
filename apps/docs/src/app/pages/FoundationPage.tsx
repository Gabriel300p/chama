import { Button } from "@chama/ui/button";
import { Input } from "@chama/ui/input";
import { Status } from "@chama/ui/status";
import { Link, useLocation } from "@tanstack/react-router";
import { ThemeTokens } from "../../shared/components/ThemeTokens";
import { DocPage } from "./DocPage/DocPage";
import type { DocPageProps } from "./DocPage/types";

const chapters: Record<string, DocPageProps> = {
	"/foundations": {
		category: "Fundamentos / Design system",
		title: "A marca vira interface.",
		description:
			"Dois temas, os mesmos papéis: cores, tipografia, espaço e interação. A Central demonstra a base reutilizável; cada app adota sua própria revisão visual.",
		sections: [
			{
				id: "base",
				title: "Uma linguagem para construir",
				content: (
					<>
						<div
							className={
								'brand-chapter-grid grid grid-cols-2 max-650:grid-cols-1 my-6 mx-0 [&_>_a]:grid [&_>_a]:grid-cols-[1fr_auto] [&_>_a]:gap-[10px_20px] [&_>_a]:p-6 [&_>_a]:bg-(--card) [&_>_a]:text-(--foreground) [&_>_a]:no-underline [&_>_a]:rounded-lg [&_>_a:hover]:bg-(--secondary) [&_strong]:text-size-lg [&_strong]:font-[550] [&_strong]:font-[family-name:"Chama_Display",_sans-serif] [&_a_>_span:first-of-type]:text-size-sm [&_a_>_span:first-of-type]:text-(--muted-foreground) [&_a_>_span:first-of-type]:col-[1] [&_a_>_span:last-child]:col-[2] [&_a_>_span:last-child]:row-[1_/_3] [&_a_>_span:last-child]:text-(--chama-ui-link) gap-5'
							}
						>
							{[
								[
									"colors",
									"Cores e temas",
									"Papéis, valores computados e exportações.",
								],
								[
									"typography",
									"Tipografia",
									"Hierarquia, tamanhos e legibilidade.",
								],
								[
									"layout",
									"Espaço e superfícies",
									"Escala, controles e agrupamento.",
								],
								[
									"interaction",
									"Interação e acessibilidade",
									"Foco, estados e movimento.",
								],
							].map(([path, title, text]) => (
								<Link key={path} to={`/foundations/${path}`}>
									<strong>{title}</strong>
									<span>{text}</span>
									<span aria-hidden="true">↗</span>
								</Link>
							))}
						</div>
						<p>
							A Central combina a base neutra com verde nos destaques de
							conteúdo e creme nas superfícies editoriais. No escuro, os painéis
							verdes recebem texto creme. O laranja fica nos links e botões; as
							cores dos arquivos de marca permanecem originais.
						</p>
					</>
				),
			},
			{
				id: "adotar",
				title: "Ativar quando fizer sentido",
				content: (
					<>
						<pre>
							<code>{`import "@chama/ui/styles.css";\nimport "@chama/ui/brand-theme.css";\n\n// No elemento que contém a interface:\n<html data-chama-theme="dark">\n  <Brand variant="approved" />\n</html>`}</code>
						</pre>
						<p>
							O tema é opcional. Sem o import e o atributo de ativação, os apps
							mantêm a apresentação atual. A ativação no documento também cobre
							os diálogos renderizados em portal. Um tema aplicado só em um
							contêiner não alcança portais fora dele.
						</p>
						<p>
							A biblioteca mantém as propriedades e comportamentos existentes.
							Novos atributos de apresentação permitem aplicar o tema sem
							alterar as regras de negócio.
						</p>
					</>
				),
			},
			{ id: "tokens", title: "Tokens em uso", content: <ThemeTokens /> },
		],
	},
	"/foundations/colors": {
		category: "Fundamentos / Cor",
		title: "Cor acompanha função.",
		description:
			"O mesmo significado precisa continuar legível nos dois temas. A cor de marca não substitui automaticamente uma cor semântica.",
		sections: [
			{
				id: "papeis",
				title: "Escolher pelo papel",
				content: (
					<>
						<p>
							Fundo sustenta a página; superfície agrupa informação; elevação
							diferencia uma camada. Verde destaca títulos, etapas e contexto.
							Creme dá calor aos cards e resumos no claro e contrasta com os
							painéis verdes no escuro. Laranja sinaliza links e botões.
						</p>
						<p>
							Teal é apoio contextual, com texto claro. Sucesso, atenção, erro e
							informação combinam cor, texto e ícone. Bordas de controle têm
							mais contraste que divisórias decorativas.
						</p>
						<div
							className={
								'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
							}
						>
							<Status status="pending" />
							{" · "}
							<Status status="attended" />
						</div>
					</>
				),
			},
			{
				id: "contraste",
				title: "Contraste e leitura",
				content: (
					<>
						<p>
							Texto comum deve alcançar pelo menos 4,5:1. Limites e estados
							visuais essenciais de controles precisam de 3:1. Links usam tons
							próprios para cada fundo; o hexadecimal do logo não precisa ser a
							cor do texto de um link.
						</p>
						<p>
							Os tokens escuros mantêm a referência aprovada. A verificação de
							contraste cobre os temas e os componentes renderizados, incluindo
							hover, pressionado e foco.
						</p>
					</>
				),
			},
			{
				id: "valores",
				title: "Valores e exportação",
				content: <ThemeTokens />,
			},
		],
	},
	"/foundations/typography": {
		category: "Fundamentos / Tipografia",
		title: "Hierarquia que ajuda a ler.",
		description:
			"Bricolage Grotesque dá voz aos títulos. Manrope sustenta a informação, os rótulos e a leitura contínua.",
		sections: [
			{
				id: "hierarquia",
				title: "Escala de interface",
				content: (
					<>
						<p className="brand-display-sample">Contexto para a conversa.</p>
						<div
							className={
								"docs-table max-w-full overflow-x-auto [&_table]:text-size-sm [&_table]:text-left [&_th]:py-4 [&_th]:px-3 [&_td]:py-4 [&_td]:px-3 [&_th]:border-b [&_th]:[border-bottom-style:solid] [&_th]:border-b-(--border) [&_td]:border-b [&_td]:[border-bottom-style:solid] [&_td]:border-b-(--border) [&_th]:align-top [&_td]:align-top [&_thead]:bg-(--secondary) [&_tbody_th]:font-semibold max-760:[&_th]:py-3 max-760:[&_th]:px-2 max-760:[&_td]:py-3 max-760:[&_td]:px-2 rounded-lg [&_table]:w-full [&_table]:leading-[1.65] [&_th]:whitespace-normal"
							}
						>
							<table>
								<thead>
									<tr>
										<th>Uso</th>
										<th>Família</th>
										<th>Tamanho / entrelinha</th>
										<th>Peso</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<th>Título de página</th>
										<td>Bricolage Grotesque</td>
										<td>28–42 px / 1,2</td>
										<td>550</td>
									</tr>
									<tr>
										<th>Seção</th>
										<td>Bricolage Grotesque</td>
										<td>22 px / 1,35</td>
										<td>550</td>
									</tr>
									<tr>
										<th>Corpo</th>
										<td>Manrope</td>
										<td>16 px / 24 px</td>
										<td>400</td>
									</tr>
									<tr>
										<th>Rótulo e ação</th>
										<td>Manrope</td>
										<td>14 px / 20 px</td>
										<td>600–650</td>
									</tr>
									<tr>
										<th>Detalhe</th>
										<td>Manrope</td>
										<td>12–14 px / 1,5</td>
										<td>400–600</td>
									</tr>
								</tbody>
							</table>
						</div>
					</>
				),
			},
			{
				id: "cuidados",
				title: "Conteúdo antes de decoração",
				content: (
					<>
						<p>
							Use títulos curtos, rótulos persistentes e instruções próximas do
							campo. Preserve acentos, legibilidade em tamanhos menores e espaço
							para mensagens longas. Código e valores técnicos usam uma família
							monoespaçada.
						</p>
						<p>
							<Link to="/brand/identidade" hash="tipografia">
								Consultar famílias, arquivos e licenças →
							</Link>
						</p>
					</>
				),
			},
		],
	},
	"/foundations/layout": {
		category: "Fundamentos / Composição",
		title: "Espaço para entender.",
		description:
			"Agrupar por proximidade e alinhamento, com superfícies neutras e bordas na medida necessária.",
		sections: [
			{
				id: "escala",
				title: "Escala de espaço",
				content: (
					<>
						<div
							className={
								'docs-space-scale flex flex-wrap gap-6 py-6 px-0 [&_>_div]:grid [&_>_div]:gap-3 [&_>_div]:content-end [&_span]:block [&_span]:h-6 [&_span]:bg-(--central-editorial) [&_[data-space="4"]]:w-1 [&_[data-space="8"]]:w-2 [&_[data-space="12"]]:w-3 [&_[data-space="16"]]:w-4 [&_[data-space="24"]]:w-6 [&_[data-space="32"]]:w-8 [&_[data-space="48"]]:w-12'
							}
						>
							{[4, 8, 12, 16, 24, 32, 48].map((value) => (
								<div key={value}>
									<span style={{ width: value }} />
									<code>{value} px</code>
								</div>
							))}
						</div>
						<p>
							A escala orienta distâncias e alinhamento; não impõe a mesma
							densidade a uma tabela, um formulário e uma peça de marca.
						</p>
					</>
				),
			},
			{
				id: "controles",
				title: "Superfícies e controles",
				content: (
					<>
						<p>
							Controles têm altura mínima de 48 px, raio de 8 px e rótulos de 14
							px. Campos usam texto de 16 px. O foco tem contorno de 2 px e
							afastamento de 3 px.
						</p>
						<div
							className={
								'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
							}
						>
							<label htmlFor="layout-input">Referência do pedido</label>
							<Input id="layout-input" placeholder="Ex.: Pedido 042" />
							<div
								className={
									'docs-export-row flex gap-3 flex-wrap mt-6 [&_[data-slot="button"]]:whitespace-normal max-650:flex-col'
								}
							>
								<Button type="button">Ação principal</Button>
								<Button variant="outline" type="button">
									Ação secundária
								</Button>
							</div>
						</div>
						<p>
							O tema altera apresentação, não validação nem regras do
							formulário. Campos de demonstração não enviam dados.
						</p>
					</>
				),
			},
		],
	},
	"/foundations/interaction": {
		category: "Fundamentos / Interação",
		title: "Estados visíveis. Ações claras.",
		description:
			"Teclado, foco e significado fazem parte do desenho, nos temas claro e escuro.",
		sections: [
			{
				id: "estados",
				title: "Estados de controle",
				content: (
					<>
						<p>
							Padrão, hover, pressionado, foco e desabilitado têm tratamentos
							próprios. Uma ação indisponível mantém seu rótulo e usa a
							semântica nativa de disabled.
						</p>
						<div
							className={
								'docs-component-demo docs-export-row border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4 flex gap-3 flex-wrap mt-6 [&_[data-slot="button"]]:whitespace-normal max-650:flex-col'
							}
						>
							<Button type="button">Experimente o foco</Button>
							<Button type="button" disabled>
								Indisponível
							</Button>
						</div>
						<p>
							Use Tab para percorrer controles e Enter ou Espaço para acionar
							botões. Os diálogos mantêm o foco dentro da camada e devolvem ao
							acionador ao fechar.
						</p>
					</>
				),
			},
			{
				id: "semantica",
				title: "Significado além da cor",
				content: (
					<p>
						Erros têm mensagem vinculada ao campo; feedback informa o que
						aconteceu e como seguir. A situação do contato é comunicada por
						texto e ícone. Uma cor nova não cria um novo estado de negócio.
					</p>
				),
			},
			{
				id: "movimento",
				title: "Movimento com propósito",
				content: (
					<>
						<p>
							Resposta de botão em 120 ms; substituição de conteúdo em 180 ms. A
							alternância de tema mantém a transição existente. A preferência de
							movimento reduzido elimina deslocamentos e animações dispensáveis.
						</p>
						<p>
							<Link to="/components/state-transition">
								Experimentar StateTransition →
							</Link>
							{" · "}
							<Link to="/components/modal">Consultar Modal →</Link>
						</p>
					</>
				),
			},
		],
	},
};
export function FoundationPage() {
	const path = useLocation({ select: (location) => location.pathname });
	return <DocPage {...(chapters[path] ?? chapters["/foundations"])} />;
}
