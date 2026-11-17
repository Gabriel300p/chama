import { Button } from "@chama/ui/button";
import { Input } from "@chama/ui/input";
import { Status } from "@chama/ui/status";
import { Link, useLocation } from "@tanstack/react-router";
import { ThemeTokens } from "../../ThemeTokens";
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
						<div className="brand-chapter-grid">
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
						<div className="docs-component-demo">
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
						<div className="docs-table">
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
						<div className="docs-space-scale">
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
						<div className="docs-component-demo">
							<label htmlFor="layout-input">Referência do pedido</label>
							<Input id="layout-input" placeholder="Ex.: Pedido 042" />
							<div className="docs-export-row">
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
						<div className="docs-component-demo docs-export-row">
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
