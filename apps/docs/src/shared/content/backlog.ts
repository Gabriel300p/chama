import historicalMatrixUrl from "../../../../../docs/definicao-chama/04-decisoes-backlog.md?url&no-inline";
import returnBriefingUrl from "../../../../../docs/product/briefing-finalizacao-contato.md?url&no-inline";
import type { BacklogGroup } from "./backlog-types";

const historicalMatrix = {
	label: "Matriz histórica · B01–B08",
	href: historicalMatrixUrl,
};
const currentRules = {
	label: "Regras e evolução do produto",
	to: "/rules",
	hash: "source",
};
const notificationGuide = {
	label: "Notificações e roteiro físico",
	to: "/product/delivery",
	hash: "notificacoes",
};
const alignment = { label: "Alinhamento com Gabriel · 16/11/2026" };
const returnAlignment = { label: "Briefing com Gabriel · 17/11/2026" };
const returnBriefing = {
	label: "Briefing e dimensionamento · B11",
	to: "/product/backlog/registro-retorno-contestacao",
	hash: "briefing",
};
const returnDownload = {
	label: "Baixar briefing em Markdown",
	href: returnBriefingUrl,
};

/** One editorial source for the current backlog. IDs B01–B08 retain their history. */
export const BacklogGroups: BacklogGroup[] = [
	{
		id: "experiencia",
		title: "Evoluções da experiência",
		description:
			"Direções de evolução e registro das entregas, incluindo B11. A ordem de leitura não indica prioridade nem prazo.",
		items: [
			{
				id: "B04",
				title: "Pedir auxílio e receber orientação do Admin",
				status: "Evolução a detalhar",
				problem:
					"O entregador pode precisar de ajuda para conduzir uma solicitação, e apenas sinalizar uma dificuldade não oferece orientação.",
				audience: "Entregador e operador Admin; Loja no acompanhamento.",
				benefit:
					"Dar ao entregador um caminho para buscar ajuda humana e acompanhar o encaminhamento.",
				behavior:
					"Permitir relatar a dificuldade ao operador e receber orientação. Pedir apoio ou registrar ciência não confirma que houve conversa com a Loja.",
				current:
					"D25 especifica um pedido de apoio e uma ciência por contato. O fluxo básico está documentado, mas sua integração aos apps permanece pendente; orientação do operador amplia esse recorte.",
				dependencies:
					"Integrar o sinal de apoio ao registro compartilhado e definir canal, responsabilidades e acompanhamento do operador.",
				questions: [
					"Como o entregador envia contexto e recebe a orientação?",
					"Quem assume o pedido, como ele é encerrado e o que a Loja acompanha?",
					"Como tratar ausência de operador e novos pedidos de ajuda?",
				],
				sources: [
					alignment,
					historicalMatrix,
					currentRules,
					{
						label: "Apoio e ciência · especificação em backlog",
						to: "/product/backlog/apoio-operacional",
						hash: "apoio-ciencia",
					},
				],
			},
			{
				id: "B11",
				title: "Retorno e decisão da Loja",
				status: "Publicado · revisão de 17/11/2026",
				problem:
					"A declaração do entregador precisa ser simples, enquanto a Loja decide se ainda necessita de retorno. O Admin precisa distinguir decisão da Loja, encerramento automático e legado.",
				audience: "Entregador, Loja e Admin.",
				benefit:
					"Manter o gesto simples e dar à Loja responsabilidade pela decisão final, com histórico compreensível.",
				behavior:
					"O entregador desliza e avança. A solicitação aguarda a Loja, que finaliza com descrição opcional ou reabre com descrição obrigatória. Sem decisão em 24 horas, encerra automaticamente como Loja não confirmou. Antes do retorno, a Loja pode dispensar com descrição. Finalização por deslize; reabertura e dispensa em modais. Recentes do Entregador compactos, com os eventos no histórico.",
				current:
					"Gabriel rejeitou a primeira experiência com sete resultados. A revisão está publicada na API, no Entregador, na Loja e no Admin; o briefing e o diagrama abaixo representam a regra vigente. A primeira versão permanece no histórico.",
				dependencies:
					"Documentação P; implementação G. API e três apps usam protocolo 3 e publicação coordenada. A compreensão da decisão da Loja e dos prazos com os três perfis continua em V01.",
				questions: [
					"Validar a compreensão da decisão da Loja e dos prazos com os três perfis.",
					"Descrições: 500 caracteres; protocolo 3 exige recarga de consumidores antigos.",
				],
				sources: [
					returnAlignment,
					returnBriefing,
					returnDownload,
					currentRules,
				],
			},
			{
				id: "B01",
				title: "Perfil de usuário em cada app",
				status: "Evolução a detalhar",
				problem:
					"As informações de contexto do usuário ficam dispersas nas solicitações e nas identidades fictícias da demonstração.",
				audience: "Usuários da Loja, do Entregador e do Admin.",
				benefit:
					"Oferecer um lugar próprio para consultar informações e preferências relevantes a cada papel.",
				behavior:
					"Ter uma tela de perfil para o usuário de cada um dos três apps, com conteúdo adequado às suas tarefas.",
				current:
					"O protótipo usa participantes predefinidos. O detalhe de uma solicitação e a edição do telefone de retorno não constituem um perfil de usuário.",
				dependencies:
					"Definir dados, permissões e edição por papel; relacionar com B02 sem assumir que uma tela de perfil já implica autenticação de produção.",
				questions: [
					"Quais informações cada usuário consulta e pode editar?",
					"Quais dados são pessoais, pertencem à Loja ou podem ser vistos por outros papéis?",
					"Quais preferências permanecem no navegador e quais acompanham a conta?",
				],
				sources: [alignment, historicalMatrix],
			},
			{
				id: "B10",
				title: "Chat entre Loja e Entregador com auxílio de IA",
				status: "Em exploração",
				problem:
					"O retorno depende de comunicação externa ao app e não reúne o diálogo no contexto da solicitação.",
				audience: "Loja e Entregador.",
				benefit:
					"Investigar se uma conversa integrada com auxílio de IA facilita a compreensão e o encaminhamento do contato.",
				behavior:
					"Explorar um chat vinculado à solicitação entre Loja e Entregador. O papel da IA está em aberto: não há decisão sobre sugestões de texto, resumos, mediação ou autonomia.",
				current:
					"O produto registra uma mensagem inicial e oferece abertura do discador. Ainda não há chat nem IA na conversa.",
				dependencies:
					"Definir a necessidade de comunicação, o papel da IA e o acesso ao histórico; considerar o registro e a contestação de B11. A decisão da Loja segue B11 revisado; B09 preserva sua origem histórica. Avaliar provedor e custos em uma etapa futura.",
				questions: [
					"Que dificuldade a IA deve ajudar a resolver na conversa?",
					"Quem pode ler as mensagens e por quanto tempo elas ficam disponíveis?",
					"Como as pessoas controlam a participação da IA e continuam se ela estiver indisponível?",
				],
				sources: [alignment],
			},
			{
				id: "B06",
				title: "Alternar entre modo claro e escuro nos apps",
				status: "Evolução a detalhar",
				problem:
					"A aparência atual dos apps não oferece a mesma escolha de tema disponível na Central.",
				audience: "Usuários da Loja, do Entregador e do Admin.",
				benefit:
					"Permitir adaptar a aparência à preferência da pessoa e às condições de leitura.",
				behavior:
					"Disponibilizar modos claro e escuro nos três apps. Recuperar D22 como referência de opção Sistema e preferência por app no detalhamento.",
				current:
					"A Central já possui alternância de tema. D22 planejou dois temas para os apps, mas a previsão no design system não comprova que o seletor esteja implementado nos três.",
				dependencies:
					"Completar e revisar os tokens e estados nos dois temas, incluindo diálogos, gráficos, foco e contraste.",
				questions: [
					"Onde fica o seletor em cada experiência?",
					"Como confirmar o comportamento da opção Sistema e da preferência independente por app?",
					"Como verificar legibilidade em uso móvel e diferentes condições de luz?",
				],
				sources: [alignment, historicalMatrix, currentRules],
			},
		],
	},
	{
		id: "outras-oportunidades",
		title: "Outras oportunidades recuperadas",
		description:
			"Ideias do histórico que continuam úteis para discussão, sem compromisso de construção.",
		items: [
			{
				id: "B09",
				title: "Confirmar o contato pelas duas partes",
				status: "Antecedente de B11 revisado",
				problem:
					"A confirmação unilateral não registra o reconhecimento da conversa pela Loja.",
				audience: "Loja e Entregador; Admin no acompanhamento.",
				benefit:
					"Preservar a hipótese de aceite bilateral para comparação com o fluxo escolhido.",
				behavior:
					"A proposta histórica pedia confirmação das duas partes. B11 revisado incorpora a decisão da Loja após o deslize direto, com encerramento automático identificado após 24 horas sem decisão.",
				current:
					"A decisão atual está especificada em B11. Esta ficha preserva sua origem histórica; não representa outra implementação pendente.",
				dependencies:
					"A implementação e a validação da decisão atual pertencem a B11 revisado, com os limites definidos no briefing vigente.",
				questions: [
					"Uma validação futura com usuários justificaria exigir aceite da Loja em todos os contatos?",
				],
				sources: [alignment, returnAlignment, returnBriefing, currentRules],
			},
			{
				id: "B02",
				title: "Cadastros e gestão de vínculos",
				status: "Ideia do histórico",
				problem:
					"Participantes e vínculos precisam ser definidos no cenário fictício.",
				audience: "Operador Admin e responsáveis pelas lojas.",
				benefit:
					"Permitir manter a operação sem editar os exemplos do protótipo.",
				behavior:
					"Explorar cadastro de participantes e manutenção das associações entre lojas e entregadores.",
				current:
					"O cenário publicado tem três lojas predefinidas vinculadas ao mesmo entregador; isso não oferece gestão de cadastros.",
				dependencies:
					"Definir responsáveis, permissões e efeito dos vínculos nos registros anteriores; conectar a B01 e B03.",
				questions: [
					"Quem pode cadastrar, alterar ou desativar participantes?",
					"Como preservar o histórico quando um vínculo muda?",
				],
				sources: [historicalMatrix, currentRules],
			},
			{
				id: "B05",
				title: "Reabrir ou corrigir um atendimento",
				status: "Publicado em B11 revisado",
				problem:
					"Um encerramento equivocado precisava de correção sem apagar o histórico. A reabertura pela Loja foi entregue em B11.",
				audience: "Loja na correção; Entregador e Admin no acompanhamento.",
				benefit: "Recuperar erros de encerramento preservando o que aconteceu.",
				behavior:
					"B11 revisado define reabertura somente pela Loja, com descrição obrigatória, enquanto aguarda sua decisão ou em até 24 horas inclusivas de qualquer encerramento. Preserva ID, criação e histórico.",
				current:
					"A revisão integra finalização, dispensa e encerramento automático à mesma reabertura. Entregador e Admin não decidem pela Loja.",
				dependencies:
					"Integra o ciclo B11, com atualização da fila, histórico, indicadores e proteção contra ações antigas. Esta ficha não cria uma segunda entrega de reabertura.",
				questions: [
					"As pessoas compreendem o prazo e os motivos de reabertura exibidos na Loja? Validar junto de V01.",
				],
				sources: [
					historicalMatrix,
					returnAlignment,
					returnBriefing,
					returnDownload,
				],
			},
			{
				id: "B08",
				title: "Filtrar histórico por data ou intervalo personalizado",
				status: "Pedido anterior registrado",
				problem:
					"Os períodos prontos não permitem consultar qualquer dia ou intervalo escolhido pela Loja.",
				audience: "Usuário da Loja consultando o histórico.",
				benefit: "Encontrar solicitações de um período específico.",
				behavior:
					"Acrescentar seleção de uma data ou intervalo aos períodos prontos, preservando as opções atuais.",
				current:
					"O histórico oferece Todos, Hoje, 7 e 30 dias, combinados com busca e situação.",
				dependencies:
					"Definir seleção, limites, fuso de referência e combinação com os demais filtros.",
				questions: [
					"Como escolher e limpar o intervalo no desktop e no celular?",
					"Quais limites e mensagens ajudam a corrigir um intervalo inválido?",
				],
				sources: [
					historicalMatrix,
					{ label: "Pedido de Gabriel · 16/11/2026, preservado em B08" },
				],
			},
		],
	},
	{
		id: "validacao",
		title: "O que precisamos validar",
		description:
			"Atividades para aprender com pessoas. Verificações técnicas anteriores não demonstram benefício de uso.",
		items: [
			{
				id: "V01",
				title: "Compreensão do fluxo pelos três públicos",
				status: "Validação pendente",
				problem:
					"Ainda não há pesquisa com pessoas dos três públicos comprovando a compreensão do fluxo.",
				audience: "Pessoas que representam Loja, Entregador e operação Admin.",
				benefit:
					"Identificar dúvidas e dificuldades antes de ampliar o produto.",
				behavior:
					"Observar tarefas de solicitar, retornar, confirmar e acompanhar sem orientação que esconda dificuldades.",
				current:
					"Há revisões por IA, inspeções e testes técnicos; não equivalem a pesquisa com usuários ou impacto operacional medido.",
				dependencies:
					"Definir participantes, tarefas e forma de registro da pesquisa.",
				questions: [
					"As pessoas distinguem tentativa de ligação, conversa e solução da entrega?",
					"Encontram a próxima ação sem ajuda?",
				],
				sources: [
					{ label: "Versão atual", to: "/product/delivery", hash: "limites" },
				],
			},
			{
				id: "V02",
				title: "Uso móvel e instalação em celulares reais",
				status: "Validação em contexto pendente",
				problem:
					"Uma inspeção responsiva no navegador não cobre o uso do entregador em um telefone físico.",
				audience: "Entregadores em Android e iPhone.",
				benefit:
					"Verificar leitura, navegação, instalação e confirmação nas condições de uso pretendidas.",
				behavior:
					"Revisar instalação, acesso pelo navegador, retomada de conexão e uso das ações em dispositivos reais.",
				current:
					"O Entregador publicado possui ação de instalação e recuperação de conexão. Há relato de instalação e permissão no Android, sem modelo/versões informados; o restante do ciclo e o iPhone ainda precisam de evidência. Isso não equivale a pesquisa em contexto com entregadores.",
				dependencies:
					"Acesso a dispositivos e registro de modelo, sistema e navegador. H01 acompanha instalação; H02 acompanha recebimento e abertura do push. Os mesmos resultados físicos alimentam V02, sem repetir a atividade.",
				questions: [
					"As instruções de instalação são compreendidas em cada sistema?",
					"A leitura e a confirmação permanecem claras com atenção dividida e após perda de conexão?",
				],
				sources: [currentRules, notificationGuide],
			},
		],
	},
	{
		id: "operacao",
		title: "Preparação para uma operação real",
		description:
			"Necessidades condicionadas a uma decisão futura de uso real. Não são defeitos do recorte demonstrativo nem escopo contratado.",
		items: [
			{
				id: "O01",
				title: "Persistência, acesso e continuidade da operação",
				status: "Preparação futura",
				problem:
					"A demonstração usa participantes fictícios e memória temporária, sem controle de acesso operacional.",
				audience:
					"Responsáveis pelo produto, operação e usuários dos três apps.",
				benefit:
					"Definir as condições necessárias para usar o produto com dados e participantes reais.",
				behavior:
					"Antes de uma implantação real, definir persistência, autenticação, permissões, recuperação de dados e responsabilidades de operação.",
				current:
					"A demonstração pública da Central usa uma operação fictícia compartilhada entre dispositivos. Sem handoff de publicação, reiniciar a API restaura os exemplos; os perfis da demonstração não são contas autenticadas.",
				dependencies:
					"Decisão de avançar além do protótipo, requisitos operacionais e avaliação explícita de infraestrutura e custos.",
				questions: [
					"Quais dados precisam persistir e quem pode acessá-los?",
					"Quem responde por disponibilidade, recuperação e manutenção?",
				],
				sources: [
					currentRules,
					{ label: "Arquitetura atual", to: "/engineering/architecture" },
				],
			},
		],
	},
	{
		id: "historico",
		title: "Histórico e frentes existentes",
		description:
			"Contexto para não reiniciar trabalho já feito ou confundir código isolado com entrega publicada.",
		items: [
			{
				id: "B03",
				title: "Um entregador atender várias lojas",
				status: "Cenário publicado · vínculos predefinidos",
				problem: "O cenário inicial previa uma loja exclusiva por entregador.",
				audience: "Entregador, lojas e operação Admin.",
				benefit:
					"Representar um entregador com solicitações de mais de uma loja.",
				behavior:
					"Consultar e atender contatos das lojas vinculadas ao entregador, mantendo o contexto de cada solicitação.",
				current:
					"A publicação já associa Z Deli, Holy Burger e Osnir Hamburger ao mesmo entregador fictício. A antiga restrição de uma loja foi superada nesse cenário; gestão dinâmica dos vínculos segue em B02.",
				dependencies:
					"Não reconstruir o cenário existente. Uma expansão depende das decisões de cadastro e associação de B02.",
				questions: [
					"Que necessidade de associação ainda não é atendida pelo cenário atual?",
				],
				sources: [historicalMatrix, currentRules],
			},
			{
				id: "B07",
				title: "Central do Produto: aprendizados e evolução",
				status: "Publicado · atualização contínua",
				problem:
					"A ideia original pedia explicar exploração, aprendizados e resultados além das telas.",
				audience: "Pessoas avaliadoras e leitoras da Central.",
				benefit: "Tornar decisões, processo e evidências compreensíveis.",
				behavior:
					"Relacionar problema, escolhas, construção e resultados efetivamente observados.",
				current:
					"A Central já reúne produto, decisões, processo com IA e evidências em páginas próprias. Novos aprendizados e resultados devem ser incorporados após sua confirmação; a documentação não comprova pesquisa ou benefício operacional.",
				dependencies:
					"A narrativa e as evidências já estão publicadas. Incorporar novos aprendizados após confirmação; pesquisa com usuários permanece em V01 e não impede reconhecer a entrega da Central.",
				questions: ["Que aprendizados novos precisam entrar na Central?"],
				sources: [historicalMatrix, { label: "Central do Produto", to: "/" }],
			},
			{
				id: "H01",
				title: "PWA do Entregador",
				status: "Publicado · validação física pendente",
				problem:
					"Facilitar o acesso ao Entregador no celular sem exigir um aplicativo nativo.",
				audience: "Entregadores em Android e iPhone.",
				benefit: "Oferecer instalação pela tela inicial e acesso recorrente.",
				behavior:
					"Manter a experiência instalável e também acessível pelo navegador.",
				current:
					"Manifesto, ícones e ação de instalar estão publicados. Gabriel relatou instalação no Android, sem modelo e versões registrados. Instalação no iPhone e retomada em aparelhos reais seguem pendentes em V02. O app depende de conexão e não tem cache offline; recebimento de push é acompanhado em H02.",
				dependencies:
					"Registrar instalação, abertura pelo ícone e retomada em Android e iPhone no roteiro compartilhado com V02. Não é necessário reconstruir o PWA.",
				questions: [
					"Como a instalação e a retomada se comportam em cada sistema físico?",
				],
				sources: [currentRules, notificationGuide],
			},
			{
				id: "H02",
				title: "Validar recebimento do Web Push em celulares",
				status: "Publicado · validação física pendente",
				problem:
					"A atualização por SSE exige o app aberto e não demonstra aviso com o celular bloqueado.",
				audience: "Entregadores; Loja e Admin no fluxo de demonstração.",
				benefit:
					"Avisar fora da página aberta, distinguindo tentativa de envio, recebimento, abertura e registro do resultado.",
				behavior:
					"Manter o Web Push opcional já publicado: aviso de novo contato e um lembrete ao atingir o tempo de atenção. Abrir consulta o contato atual sem registrar atendimento. Concluir o recebimento e a abertura em aparelhos reais.",
				current:
					"Web Push está integrado ao Entregador e à API públicos, com testes controlados de envio, worker, abertura e reconciliação. Gabriel relatou instalação e permissão no Android. Recebimento com tela bloqueada no Android e o ciclo no iPhone ainda não têm evidência física completa.",
				dependencies:
					"Executar o roteiro físico da entrega atual, em conjunto com H01 e V02, registrando modelo, versões, horário de chegada e contato aberto. Aceite do provedor e testes controlados não comprovam recebimento no aparelho.",
				questions: [
					"Os avisos chegam e abrem o contato correto com a tela bloqueada?",
					"O roteiro físico confirma permissão negada, reativação e recuperação de conexão, além do recebimento e da abertura?",
				],
				sources: [
					notificationGuide,
					{
						label: "Engenharia, publicação e validação do Entregador",
						to: "/engineering/entregador",
					},
				],
			},
		],
	},
];
