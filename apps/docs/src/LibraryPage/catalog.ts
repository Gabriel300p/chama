interface Entry {
	name: string;
	description: string;
	usage: string;
	variants: string[];
	accessibility: string[];
	properties: [string, string, string][];
	code: string;
}
export const LibraryEntries: Record<string, Entry> = {
	"/components/brand": {
		name: "Brand",
		description:
			"A assinatura aprovada em vetor, com compatibilidade para os usos anteriores.",
		usage:
			"Identificar o produto e oferecer retorno ao início. Use variant=approved para a identidade atual, com o tema opcional da biblioteca.",
		variants: [
			"approved: vetores originais, versões para fundos claros e escuros.",
			"compact: símbolo na variante approved; inicial tipográfica na variante legacy.",
			"legacy permanece o padrão para preservar os apps que ainda não migraram.",
		],
		accessibility: [
			"O link tem nome acessível e leva ao início.",
			"A versão visível muda com o tema; o texto do logo não é reconstruído pela fonte.",
			"Preserve os mínimos da marca e a área de proteção.",
		],
		properties: [
			["variant", "legacy", "legacy | approved; apresentação opcional"],
			[
				"compact",
				"false",
				"Usa o símbolo ou a versão tipográfica compacta, conforme a variante",
			],
		],
		code: '<Brand variant="approved" compact={false} />',
	},
	"/components/modal": {
		name: "Modal",
		description:
			"Diálogo controlado com título, descrição, fechamento e retorno de foco.",
		usage:
			"Apresentar uma tarefa ou detalhe que precisa de uma camada própria. Conteúdo extenso continua rolável, inclusive no celular.",
		variants: [
			"Controlado por open e onOpenChange.",
			"Título e descrição identificam a camada; children define o conteúdo.",
			"Escape, acionador de fechar e mudança externa de open encerram o diálogo.",
		],
		accessibility: [
			"Mantém o foco dentro da camada enquanto estiver aberta.",
			"Ao fechar, retorna o foco ao elemento que abriu, se ele ainda existir.",
			"O tema deve alcançar o documento porque o diálogo usa portal.",
		],
		properties: [
			["open", "Obrigatória", "boolean; controla visibilidade"],
			["onOpenChange", "Obrigatória", "Recebe o novo estado de abertura"],
			["title / description", "Obrigatórias", "Nome e descrição acessíveis"],
			["children", "Obrigatória", "Conteúdo React"],
		],
		code: '<Modal open={open} onOpenChange={setOpen}\n  title="Contexto do contato" description="Exemplo local">\n  <p>Informação do contato.</p>\n</Modal>',
	},
	"/components/pagination": {
		name: "Pagination",
		description: "Navegação controlada entre páginas de contatos.",
		usage:
			"Dividir uma coleção em páginas quando o total ultrapassar o tamanho escolhido. A composição mantém a página dentro dos limites ao mudar dados ou filtros.",
		variants: [
			"total até pageSize: mostra somente a contagem.",
			"Mais de uma página: faixa atual, número da página e ações anterior/próxima.",
			"Primeira e última páginas desabilitam as ações que ultrapassariam limites.",
		],
		accessibility: [
			"Botões têm nomes Página anterior e Próxima página.",
			"A composição deve anunciar a atualização da lista quando necessário.",
			"page começa em 1; pageSize precisa ser positivo.",
		],
		properties: [
			["page", "Obrigatória", "Página atual, começando em 1"],
			["total", "Obrigatória", "Quantidade de contatos"],
			["pageSize", "10", "Itens por página"],
			["onChange", "Obrigatória", "Recebe a página solicitada"],
		],
		code: "<Pagination page={page} total={25}\n  pageSize={10} onChange={setPage} />",
	},
	"/components/metric-card": {
		name: "MetricCard",
		description: "Uma medida com rótulo, contexto e tendência opcional.",
		usage:
			"Destacar um indicador com sua unidade e contexto. Cor de tendência não substitui significado; uma alta não é necessariamente positiva.",
		variants: [
			"layout: card ou inline; density: comfortable ou compact.",
			"tone e trend.tone: accent, danger, info, negative, neutral, positive, success e warning.",
			"Descrição, ícone, tendência e legenda são opcionais.",
		],
		accessibility: [
			"Rótulo e valor permanecem em texto.",
			"O ícone é decorativo e fica fora da árvore acessível.",
			"Forneça contexto no rótulo, descrição e tendência; os valores da demonstração são fictícios.",
		],
		properties: [
			["label / value", "Obrigatórias", "Conteúdo React para nome e medida"],
			["layout / density", "card / comfortable", "Composição e densidade"],
			["tone", "accent", "Tratamento semântico do ícone"],
			["trend", "—", "{ label?, value, tone? }"],
			[
				"description / caption / icon",
				"—",
				"Contexto, legenda e ícone opcionais",
			],
			["aria-label / className", "—", "Nome do artigo e personalização"],
		],
		code: '<MetricCard label="Contatos demonstrativos" value="42"\n  tone="info" description="Exemplo sem dados de operação"\n  trend={{ label: "Variação", value: "+4", tone: "neutral" }} />',
	},
	"/components/contact-detail": {
		name: "ContactDetail",
		description:
			"Detalhe de contato em diálogo, com mensagem, situação, participantes e atividade.",
		usage:
			"Consultar o contexto de um contato sem sair da lista. A tela é de leitura e não confirma atendimento nem realiza ligações.",
		variants: [
			"Sem contact: diálogo fechado.",
			"pending e attended são apresentados pelo Status.",
			"internalPhone acrescenta o telefone interno quando a composição o fornece.",
		],
		accessibility: [
			"Herda o gerenciamento de foco e o fechamento de Modal.",
			"Mensagem longa permanece completa e rolável.",
			"Dados de exemplo são fictícios. O componente exibe dados fornecidos, sem controlar autorização de servidor.",
		],
		properties: [
			[
				"contact",
				"—",
				"Contato com id, reference, message, store, courier, phone, contactName, status e events",
			],
			[
				"contact.events",
				"No contato",
				"Eventos created | notified | confirmed, com at e actor",
			],
			["close", "Obrigatória", "Fecha o detalhe na composição"],
			["internalPhone", "—", "Telefone interno opcional"],
		],
		code: "<ContactDetail contact={selectedContact}\n  close={() => setSelectedContact(undefined)} />",
	},
	"/components/app-home-header": {
		name: "AppHomeHeader",
		description: "Saudação com nome de exibição e área opcional de ações.",
		usage:
			"Abrir uma tela inicial do app com uma saudação direta. O componente usa h1; sua demonstração fica em um documento isolado.",
		variants: [
			"Sem nome: mostra somente a saudação.",
			"Com nome: usa o primeiro nome.",
			"Nomes contendo @ não são exibidos como nome pessoal; rightSlot é opcional.",
		],
		accessibility: [
			"O título é h1, para uma tela em que ele seja o título principal.",
			"Não dependa de truncamento para informação essencial.",
			"Controles de rightSlot precisam de nomes e foco próprios.",
		],
		properties: [
			["greeting", "Obrigatória", "Texto de saudação"],
			["userName", "—", "Nome opcional; pode ser null"],
			["rightSlot", "—", "Conteúdo React à direita"],
			["className", "—", "Personalização da composição"],
		],
		code: '<AppHomeHeader greeting="Bom dia" userName="Joana Silva"\n  rightSlot={<Button>Ajuda</Button>} />',
	},
	"/components/dashboard-shell": {
		name: "DashboardShell",
		description:
			"Estrutura de tela com navegação, barra superior e conteúdo rolável.",
		usage:
			"Compor uma tela de operação. Sidebar, topBar, navegação mobile e conteúdo são fornecidos pela aplicação; a estrutura não cria rotas nem regras de acesso.",
		variants: [
			"sidebar e topBar definem as áreas externas ao conteúdo.",
			"children ocupa a área principal rolável.",
			"mobileNavigation permite uma navegação própria para telas menores.",
		],
		accessibility: [
			"Forneça títulos, nomes de navegação e indicação da rota atual.",
			"O componente cria main; a demonstração é isolada para não aninhar regiões principais.",
			"A composição deve tornar o conteúdo rolável acessível pelo teclado.",
		],
		properties: [
			[
				"sidebar / topBar / children",
				"Obrigatórias",
				"Áreas React da composição",
			],
			["mobileNavigation", "—", "Navegação adicional em telas menores"],
			[
				"className / mainClassName",
				"—",
				"Personalização do contêiner e da área principal",
			],
		],
		code: "<DashboardShell sidebar={<Sidebar />} topBar={<TopBar />}\n  mobileNavigation={<MobileNav />}>\n  <Content />\n</DashboardShell>",
	},
	"/components/state-transition": {
		name: "StateTransition",
		description: "Transição de conteúdo quando sua identidade muda.",
		usage:
			"Ajudar a perceber uma troca de estado ou conteúdo. Use onde há uma mudança significativa, sem animar a entrada de todos os blocos de uma página.",
		variants: [
			"identity define quando o conteúdo é remontado.",
			"Transição de 180 ms: opacidade e deslocamento vertical de 5 px.",
			"Movimento reduzido remove deslocamento e duração.",
		],
		accessibility: [
			"A composição deve anunciar mudanças pertinentes com uma região de status.",
			"A remontagem não pode remover inesperadamente o controle focado.",
			"Animação não substitui informação sobre o estado.",
		],
		properties: [
			["identity", "Obrigatória", "string; identifica o conteúdo atual"],
			["children", "Obrigatória", "Conteúdo React"],
			["className", "—", "Personalização do contêiner"],
		],
		code: "<StateTransition identity={state}>\n  <p>{message}</p>\n</StateTransition>",
	},
};
