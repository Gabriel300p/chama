import historicalMatrixUrl from "../../../../../docs/definicao-chama/04-decisoes-backlog.md?url&no-inline";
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
const alignment = { label: "Alinhamento com Gabriel · 16/11/2026" };

/** One editorial source for the current backlog. IDs B01–B08 retain their history. */
export const BacklogGroups: BacklogGroup[] = [
	{
		id: "experiencia",
		title: "Evoluções da experiência",
		description:
			"Os cinco pedidos deste alinhamento. A ordem de leitura não indica prioridade.",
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
				sources: [alignment, historicalMatrix, currentRules],
			},
			{
				id: "B09",
				title: "Confirmar o contato pelas duas partes",
				status: "Evolução a detalhar",
				problem:
					"A confirmação unilateral do entregador não registra se a Loja também reconhece que a conversa ocorreu.",
				audience: "Loja e Entregador; Admin no acompanhamento.",
				benefit:
					"Dar visibilidade à concordância das duas partes sobre o atendimento da solicitação de contato.",
				behavior:
					"Encerrar a solicitação somente após Loja e Entregador confirmarem que conversaram. Isso não exige solucionar o problema da entrega. A confirmação bilateral é uma declaração das pessoas, não uma comprovação automática da ligação.",
				current:
					"Hoje, a confirmação explícita do entregador marca o contato como atendido. Ler o aviso ou abrir o discador não confirma atendimento. Essa regra continua vigente nos apps até uma implementação futura.",
				dependencies:
					"Revisar o ciclo de atendimento, a ação da Loja e os efeitos em histórico, filtros e indicadores antes de implementar.",
				questions: [
					"Como apresentar a espera pela confirmação da outra parte?",
					"O que acontece quando alguém discorda ou não responde?",
					"Como corrigir uma confirmação equivocada sem perder o histórico?",
				],
				sources: [alignment, currentRules],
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
					"Definir a necessidade de comunicação, o papel da IA, o acesso ao histórico e a relação com a confirmação bilateral B09. Avaliar provedor e custos em uma etapa futura.",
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
				status: "Ideia do histórico",
				problem:
					"Uma confirmação equivocada não tem um fluxo próprio de correção.",
				audience: "Loja, Entregador e Admin, com responsabilidades a definir.",
				benefit: "Recuperar erros de confirmação preservando o que aconteceu.",
				behavior:
					"Explorar correção ou reabertura com histórico explícito e retorno coerente às pendências.",
				current:
					"A confirmação atual encerra o atendimento; o Admin não confirma nem reabre pelo entregador.",
				dependencies:
					"Definir responsabilidade e efeito nas filas e indicadores; considerar o futuro ciclo bilateral B09.",
				questions: [
					"Quem pode corrigir e é necessário informar um motivo?",
					"Como a outra parte toma conhecimento da reabertura?",
				],
				sources: [historicalMatrix],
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
					{ label: "Versão atual", to: "/product/delivery", hash: "proximo" },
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
					"Acesso a dispositivos e definição dos cenários; relacionar os testes de notificações à frente H02.",
				questions: [
					"As instruções de instalação são compreendidas em cada sistema?",
					"A leitura e a confirmação permanecem claras com atenção dividida e após perda de conexão?",
				],
				sources: [
					currentRules,
					{ label: "Versão atual", to: "/product/delivery" },
				],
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
					"A demonstração pública da Central usa uma operação fictícia compartilhada entre dispositivos. Reiniciar a API restaura os exemplos; os perfis da demonstração não são contas autenticadas.",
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
				status: "Parcialmente contemplado no cenário",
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
				status: "Parcialmente entregue",
				problem:
					"A ideia original pedia explicar exploração, aprendizados e resultados além das telas.",
				audience: "Pessoas avaliadoras e leitoras da Central.",
				benefit: "Tornar decisões, processo e evidências compreensíveis.",
				behavior:
					"Relacionar problema, escolhas, construção e resultados efetivamente observados.",
				current:
					"A Central já reúne produto, decisões, processo com IA e evidências em páginas próprias. Novos aprendizados e resultados devem ser incorporados após sua confirmação; a documentação não comprova pesquisa ou benefício operacional.",
				dependencies:
					"Reaproveitar o material existente e incorporar apenas aprendizados confirmados.",
				questions: ["Que aprendizados novos precisam entrar na Central?"],
				sources: [historicalMatrix, { label: "Central do Produto", to: "/" }],
			},
			{
				id: "H01",
				title: "PWA do Entregador",
				status: "Publicado; validação física pendente",
				problem:
					"Facilitar o acesso ao Entregador no celular sem exigir um aplicativo nativo.",
				audience: "Entregadores em Android e iPhone.",
				benefit: "Oferecer instalação pela tela inicial e acesso recorrente.",
				behavior:
					"Manter a experiência instalável e também acessível pelo navegador.",
				current:
					"Manifesto, ícones, ação de instalar e Web Push estão publicados. Gabriel confirmou instalação e permissão no Android; recebimento bloqueado e iPhone seguem em validação. O app depende de conexão e não tem cache offline.",
				dependencies:
					"Concluir evidência em aparelhos reais antes de declarar instalação e uso comprovados nesses dispositivos.",
				questions: [
					"Como a instalação e a retomada se comportam em cada sistema físico?",
				],
				sources: [currentRules],
			},
			{
				id: "H02",
				title: "Web Push para o Entregador",
				status: "Publicado; validação física em andamento",
				problem:
					"A atualização por SSE exige o app aberto e não demonstra aviso com o celular bloqueado.",
				audience: "Entregadores; Loja e Admin no fluxo de demonstração.",
				benefit:
					"Investigar avisos fora da página aberta, sem confundir envio com leitura ou conversa.",
				behavior:
					"Dar continuidade à prova de conceito existente e verificar permissão, entrega e abertura do contato em um telefone real.",
				current:
					"Web Push está integrado ao Entregador e à API públicos, com testes controlados de envio, worker, toque e reconciliação. Instalação e permissão no Android foram confirmadas por Gabriel; o teste de aviso com tela bloqueada e o ciclo no iPhone permanecem pendentes.",
				dependencies:
					"Concluir o roteiro físico em Android e iPhone e registrar chegada, abertura e confirmação. O aceite do provedor e os testes controlados não comprovam recebimento no aparelho.",
				questions: [
					"Os avisos chegam e abrem o contato correto com a tela bloqueada?",
					"Como comunicar permissão negada e indisponibilidade sem prometer entrega garantida?",
				],
				sources: [
					{
						label: "Engenharia, publicação e validação do Entregador",
						to: "/engineering/entregador",
					},
				],
			},
		],
	},
];
