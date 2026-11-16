import type { Entry } from "./catalog";

export const ExtendedEntries: Record<string, Entry> = {
	"/components/data-table": {
		name: "DataTable",
		description:
			"Tabela controlada com ordenação, colunas e apresentação móvel.",
		usage:
			"Comparar registros já preparados pelo app. Filtragem, ordenação e paginação dos dados pertencem à composição; a tabela emite as ações.",
		variants: [
			"Colunas TanStack com caption e identificadores estáveis.",
			"Ordenação e visibilidade controladas; renderer próprio abaixo de 768 px.",
		],
		accessibility: [
			"Use caption descritivo, cabeçalhos e IDs estáveis.",
			"Cabeçalhos ordenáveis são botões com estado aria-sort.",
			"O renderer móvel precisa manter informações e ações equivalentes.",
		],
		properties: [
			[
				"columns / data",
				"Obrigatórias",
				"Colunas tipadas e registros preparados pelo consumidor",
			],
			[
				"sorting / onSortingChange",
				"Obrigatórias",
				"Estado de ordenação e callback; não ordena os dados por conta própria",
			],
			[
				"getRowId / caption / renderMobile",
				"Obrigatórias",
				"Identidade, nome da tabela e composição móvel",
			],
			[
				"columnVisibility / onColumnVisibilityChange",
				"Opcionais",
				"Controle das colunas visíveis",
			],
		],
		code: '<DataTable columns={columns} data={sortedRows}\n  sorting={sorting} onSortingChange={setSorting}\n  getRowId={(row) => row.id} caption="Contatos"\n  renderMobile={(row) => <ContactRow item={row} />} />',
	},
	"/components/data-pagination": {
		name: "DataPagination",
		description:
			"Adaptador da paginação B-Boss, com total, páginas numeradas e tamanho controlado.",
		usage:
			"Paginar tabelas ou listas com total conhecido. A composição mantém página e tamanho coerentes ao mudar o filtro ou o total.",
		variants: [
			"Tamanhos de página: 10, 25 e 50.",
			"Primeira e última página desabilitam a direção correspondente; vazio mostra zero registros.",
		],
		accessibility: [
			"Os botões têm nomes de direção.",
			"A página atual usa aria-current; o Select tem nome acessível.",
			"Forneça itemLabel apropriado ao conjunto de dados.",
		],
		properties: [
			[
				"page / pageSize / total",
				"Obrigatórias",
				"Página a partir de 1, tamanho e total",
			],
			[
				"onPageChange / onPageSizeChange",
				"Obrigatórias",
				"Callbacks controlados pela composição",
			],
			[
				"itemLabel",
				"registros",
				"Nome do conjunto na contagem e nos controles",
			],
		],
		code: "<DataPagination page={page} pageSize={size} total={32}\n  onPageChange={setPage}\n  onPageSizeChange={(size) => { setSize(size); setPage(1); }} />",
	},
	"/components/text-filter": {
		name: "TextFilter",
		description:
			"Busca textual da B-Boss com nome acessível e ação de limpeza.",
		usage:
			"Receber uma busca em listas e tabelas. A composição aplica a consulta e decide se deve sincronizá-la com a URL.",
		variants: [
			"Apresentação preenchida com ícone de busca.",
			"Limpar aparece quando há texto e devolve foco ao campo.",
		],
		accessibility: [
			"Forneça aria-label ou um label externo associado ao campo.",
			"Placeholder complementa o nome acessível, sem substituí-lo.",
			"A limpeza mantém o contexto de teclado.",
		],
		properties: [
			[
				"value / onChange",
				"Obrigatórias",
				"Texto controlado e callback de alteração",
			],
			[
				"aria-label",
				"Obrigatório sem label externo",
				"Nome acessível da busca",
			],
			["placeholder", "Buscar…", "Exemplo ou orientação curta"],
		],
		code: '<TextFilter aria-label="Buscar contatos" value={search}\n  onChange={setSearch} placeholder="Referência ou mensagem" />',
	},
	"/components/select-filter": {
		name: "SelectFilter",
		description:
			"Adaptador do Funnel da B-Boss: opções pesquisáveis em popover.",
		usage:
			"Restringir uma consulta por uma categoria conhecida. O app fornece as opções, inclusive a escolha para não restringir.",
		variants: [
			"Botão com título, contagem e seleção; busca de opções no popover.",
			"As opções são pares value/label, sem regra de negócio embutida.",
		],
		accessibility: [
			"Título no botão e nome acessível no campo de busca de opções.",
			"Command/cmdk oferece seleção por teclado; Escape fecha o popover.",
			"Explique as opções com texto compreensível ao público.",
		],
		properties: [
			[
				"label / value / onChange",
				"Obrigatórias",
				"Rótulo, valor atual e callback",
			],
			["options", "Obrigatória", "Lista de objetos { value, label }"],
		],
		code: '<SelectFilter label="Situação" value={status} onChange={setStatus}\n  options={[{ value: "all", label: "Todas" }]} />',
	},
	"/components/filter-toolbar": {
		name: "FilterToolbar",
		description:
			"Composição de filtros com chips removíveis e limpeza conjunta.",
		usage:
			"Reunir controles que refinam o mesmo conjunto. Os chips tornam as restrições ativas visíveis; o app mantém os valores e callbacks.",
		variants: [
			"children recebe os controles de filtro.",
			"Chips e ação de limpar aparecem quando existem restrições ativas.",
		],
		accessibility: [
			"Chips e limpeza delegam à composição CrudTableFilters.",
			"Cada chip é um botão com nome específico para remoção.",
			"Limpar deve restaurar os valores coerentemente na composição.",
		],
		properties: [
			[
				"children",
				"Obrigatória",
				"Controles de busca, seleção ou outros filtros",
			],
			["chips", "[]", "Objetos { id, label, onRemove }"],
			["onReset", "Opcional", "Ação de limpeza dos filtros"],
		],
		code: "<FilterToolbar chips={chips} onReset={resetFilters}>\n  <TextFilter value={search} onChange={setSearch} />\n</FilterToolbar>",
	},
	"/components/column-visibility": {
		name: "ColumnVisibility",
		description: "Menu de colunas opcionais com restauração de padrões.",
		usage:
			"Personalizar uma tabela mantendo as colunas necessárias. A seleção é controlada pelo app e pode ser aplicada também à exportação.",
		variants: [
			"Itens selecionáveis com estado de visibilidade.",
			"Colunas required permanecem desabilitadas para alteração; reset é fornecido pela composição.",
		],
		accessibility: [
			"Menu Radix operável por teclado e Escape.",
			"Cada item informa seleção e disponibilidade.",
			"Ative o tema no documento para cobrir o portal.",
		],
		properties: [
			["columns", "Obrigatória", "Lista { id, label, visible, required? }"],
			["onChange", "Obrigatória", "Recebe ID e visibilidade"],
			["onReset", "Obrigatória", "Restaura o conjunto definido pelo app"],
			[
				"modal",
				"true",
				"false permite consulta não modal, como neste catálogo",
			],
		],
		code: "<ColumnVisibility modal={false} columns={columns}\n  onChange={changeVisibility} onReset={restoreColumns} />",
	},
	"/components/export-csv": {
		name: "ExportCsv",
		description:
			"Ação de exportação acompanhada de utilitários para gerar CSV.",
		usage:
			"Exportar o conjunto escolhido pela composição. O botão não consulta dados; serializeCsv e downloadCsv são utilitários separados.",
		variants: [
			"Botão secundário, com disabled quando não há dados.",
			"CSV com BOM UTF-8, ponto e vírgula, escape de aspas e proteção de valores iniciados por fórmula.",
		],
		accessibility: [
			"O botão tem texto explícito e funciona por teclado.",
			"Inicie o download por uma ação da pessoa.",
			"Informe qual conjunto será exportado quando houver filtros ou paginação.",
		],
		properties: [
			[
				"onExport",
				"Obrigatória",
				"Callback da ação; escolhe dados, colunas e nome",
			],
			["disabled", "false", "Impede a exportação"],
			[
				"serializeCsv(rows, columns)",
				"Utilitário",
				"Gera o conteúdo a partir de colunas { id, label, value }",
			],
			[
				"downloadCsv(content, filename)",
				"Utilitário",
				"Inicia o download de um arquivo CSV",
			],
		],
		code: '<ExportCsv disabled={rows.length === 0}\n  onExport={() => downloadCsv(serializeCsv(rows, columns), "contatos.csv")} />',
	},
	"/components/toast": {
		name: "Toast",
		description: "Avisos transitórios com tipos semânticos, ação e fechamento.",
		usage:
			"Comunicar resultados sem interromper a tarefa. Monte ToastProvider uma vez e use useToast nos handlers; o provider já inclui ToastViewport em portal.",
		variants: [
			"success, error, warning e info; type e title obrigatórios, mensagem e ação opcionais.",
			"Persistência ou duração; máximo de cinco avisos por padrão, mais recentes no topo.",
			"Hover e foco pausam o tempo restante. A ação fecha o aviso somente se o consumidor chamar removeToast.",
		],
		accessibility: [
			"A família original usa região live, ação e fechamento sem tomar foco.",
			"Preserve erro de validação junto ao controle, mesmo quando houver toast.",
			"Ative o tema no documento para cobrir o portal e respeite movimento reduzido.",
		],
		properties: [
			["ToastProvider", "Um por app", "children, maxToasts e defaultDuration"],
			[
				"showToast(options)",
				"useToast",
				"type, title, message, description, duration, persistent, expandable e action; retorna ID",
			],
			["removeToast(id) / clearToasts()", "useToast", "Fechamento explícito"],
			[
				"ToastViewport",
				"Interno ao provider",
				"Não monte um segundo viewport ao usar ToastProvider",
			],
		],
		code: 'const { showToast } = useToast();\nshowToast({ type: "success", title: "Retorno solicitado",\n  message: "Referência registrada." });\n// Envolva a aplicação em <ToastProvider>.',
	},
	"/components/service-notice": {
		name: "ServiceNotice",
		description: "Aviso discreto de conexão, reconexão ou cenário isolado.",
		usage:
			"Explicar quando atualizações podem estar desatualizadas ou quando um cenário não compartilha dados. Recebe o estado, sem estabelecer conexão por conta própria.",
		variants: [
			"connecting e reconnecting exibem mensagens próprias.",
			"connected não exibe aviso, exceto no modo isolated, que tem prioridade.",
		],
		accessibility: [
			"Usa output com anúncio polite.",
			"O aviso não move o foco nem substitui mensagens de erro das ações.",
			"Identifica explicitamente que os dados de um cenário são locais.",
		],
		properties: [
			["status", "Obrigatória", "connecting | connected | reconnecting"],
			["isolated", "false", "Prioriza a mensagem do cenário local isolado"],
		],
		code: '<ServiceNotice status="reconnecting" isolated={false} />',
	},
};
