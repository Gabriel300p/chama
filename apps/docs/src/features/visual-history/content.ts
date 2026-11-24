import adminTable from "../../../../../docs/evidence/admin-consolidation/contacts-desktop.png";
import adminDark from "../../../../../docs/evidence/admin-v1/dashboard-desktop.png";
import adminCurrent from "../../../../../docs/evidence/app-evolution/images/admin-atual.png";
import adminContacts from "../../../../../docs/evidence/app-evolution/images/admin-contatos-atual.png";
import storeCurrent from "../../../../../docs/evidence/app-evolution/images/loja-atual.png";
import storeDetail from "../../../../../docs/evidence/app-evolution/images/loja-detalhe-atual.png";
import storeReview from "../../../../../docs/evidence/chama-loja-central/form-desktop.png";
import storeDark from "../../../../../docs/evidence/chama-requester-fields/desktop.png";
import storeFirst from "../../../../../docs/evidence/v1/01-solicitante-desktop.png";
import courierFirst from "../../../../../docs/evidence/v1/03-entregador-desktop.png";
import adminFirst from "../../../../../docs/evidence/v1/04-admin-desktop.png";
import type { AppHistory } from "./types";

export const HistoryRepository =
	"https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto";
export const FirstVersionCommit = "b165af1441a2dd26c6b35d2972976c0d161cb29c";
export const FirstVersionUrl = "https://pure-pandora.tail323ebb.ts.net:11443/";
const storeCaptureCommit = "25f3d0c41346511ef49c2dd5654a8fcd49368dff";
const adminCaptureCommit = "841485b2eaae751bac34276f94ce6b8ea0ca6d06";
export const FirstScreens = [
	{
		name: "Loja",
		image: storeFirst,
		alt: "Primeira Loja: navegação lateral verde, formulário e explicação do fluxo.",
	},
	{
		name: "Entregador",
		image: courierFirst,
		alt: "Primeiro Entregador: lista de contatos e confirmação manual do atendimento.",
	},
	{
		name: "Admin",
		image: adminFirst,
		alt: "Primeiro Admin: três indicadores, filtros e tabela de contatos da sessão.",
	},
];

export const StoreHistory: AppHistory = {
	name: "Loja",
	description:
		"Do formulário dentro de um shell compartilhado à experiência de pedir, acompanhar e decidir sobre o retorno. A evolução envolve composição, identidade e regras do contato.",
	appUrl: "https://chama-loja.vercel.app",
	revisions: [
		{
			id: "primeiro-fluxo",
			date: "12/11/2026",
			title: "O primeiro fluxo completo",
			image: storeFirst,
			alt: FirstScreens[0].alt,
			context:
				"Era preciso demonstrar a solicitação, o retorno e a consulta no mesmo protótipo.",
			change:
				"Sidebar verde, formulário completo, explicação em três passos e acompanhamento dos contatos abaixo da solicitação.",
			reading:
				"O ponto de partida já explicava a jornada. Formulário, navegação e conteúdo de apoio dividiam bastante espaço na tela.",
			sourcePath: "docs/evidence/v1/01-solicitante-desktop.png",
			commit: FirstVersionCommit,
		},
		{
			id: "composicao-escura",
			date: "16/11/2026",
			title: "Mais espaço para solicitar e acompanhar",
			image: storeDark,
			alt: "Loja escura com navegação no topo, formulário à esquerda e pendências à direita.",
			context:
				"A direção aprovada passou a usar a marca Chama, superfícies escuras e menos contornos decorativos.",
			change:
				"Navegação no topo, duas colunas, campos preenchidos sem bordas e ação laranja ocupando a largura do formulário.",
			reading:
				"As pendências passam a aparecer ao lado do pedido. A hierarquia depende mais de espaço e superfícies do que de caixas contornadas.",
			sourcePath: "docs/evidence/chama-requester-fields/desktop.png",
			commit: "ab349734f9fafcaeef8d0de38b33a2c662cf5fcc",
		},
		{
			id: "revisao-do-pedido",
			date: "Registro integrado em 17/11/2026",
			title: "Conferir antes de enviar",
			image: storeReview,
			alt: "Formulário com contato para retorno agrupado e botão Revisar solicitação.",
			context:
				"O contato precisava deixar claro quem atenderia a ligação e qual número seria compartilhado.",
			change:
				"Nome e telefone ficam agrupados; campos obrigatórios e limite da mensagem ganham indicação. A ação abre a revisão da solicitação.",
			reading:
				"A explicação da jornada ocupa a coluna sem pendências. A captura é um registro preservado, não uma nova execução dessa versão.",
			sourcePath: "docs/evidence/chama-loja-central/form-desktop.png",
			commit: "db9223ba581af62eaf826be9e8df929dea186ebe",
		},
		{
			id: "loja-atual",
			date: "Captura de 24/11/2026",
			title: "A Loja também decide o encerramento",
			image: storeCurrent,
			alt: "Loja publicada em 24/11 com formulário e explicação de finalização ou reabertura pela Loja.",
			context:
				"O retorno informado pelo entregador deixou de ser a decisão final de toda a conversa.",
			change:
				"O fluxo atual inclui a decisão da Loja. A explicação inicial apresenta finalizar ou reabrir; solicitação e acompanhamento mantêm a composição em duas colunas.",
			reading:
				"Esta tela foi capturada no cenário local isolado do app publicado, com dados fictícios. A regra é uma evolução posterior ao MVP.",
			sourcePath: "docs/evidence/app-evolution/images/loja-atual.png",
			commit: storeCaptureCommit,
		},
		{
			id: "detalhe",
			date: "Captura de 24/11/2026",
			title: "O detalhe volta a ser um registro de consulta",
			image: storeDetail,
			alt: "Modal da Loja com mensagem em destaque, participantes à direita e histórico logo abaixo da mensagem.",
			context:
				"Gabriel apontou excesso de informação e pediu manter a modal, com organização e informações úteis.",
			change:
				"Pedido e situação no cabeçalho; mensagem primeiro; participantes no apoio lateral; histórico aproveitando o espaço abaixo da mensagem.",
			reading:
				"As decisões ficam no fluxo de acompanhamento. O detalhe permite consultar o que aconteceu, sem repetir o formulário da tela principal.",
			sourcePath: "docs/evidence/app-evolution/images/loja-detalhe-atual.png",
			commit: "25f3d0c41346511ef49c2dd5654a8fcd49368dff",
		},
	],
};

export const AdminHistory: AppHistory = {
	name: "Admin",
	description:
		"Da consulta dos contatos da sessão a um painel de operação, com pendências, distribuição por loja e uma tabela própria para investigar cada solicitação.",
	appUrl: "https://chama-admin.vercel.app",
	revisions: [
		{
			id: "primeira-consulta",
			date: "12/11/2026",
			title: "Uma visão do fluxo da sessão",
			image: adminFirst,
			alt: FirstScreens[2].alt,
			context:
				"A primeira entrega precisava permitir acompanhar a solicitação e a confirmação manual do entregador.",
			change:
				"Três indicadores no topo e tabela na mesma página, com busca, período e filtros de situação.",
			reading:
				"O shell era comum aos perfis. Os números representavam os registros daquela aba, sem uma operação sincronizada entre dispositivos.",
			sourcePath: "docs/evidence/v1/04-admin-desktop.png",
			commit: FirstVersionCommit,
		},
		{
			id: "painel-operacional",
			date: "16/11/2026",
			title: "O dashboard ganha uma tarefa própria",
			image: adminDark,
			alt: "Dashboard escuro do Admin com indicadores, volume, distribuição por loja, pendências e atividade.",
			context:
				"A visão da operação precisava mostrar volume, espera e onde estavam as pendências.",
			change:
				"Dashboard escuro com identidade Chama, seleção de período, gráfico, distribuição por loja, pendências e atividade recente.",
			reading:
				"A consulta detalhada migra para Contatos. Indicadores e gráficos passam a ocupar a visão geral, com escopo de período identificado.",
			sourcePath: "docs/evidence/admin-v1/dashboard-desktop.png",
			commit: "854f9ebb20fe007e799f67230604c4d43cca03af",
		},
		{
			id: "consulta-propria",
			date: "16/11/2026",
			title: "Uma área para investigar os contatos",
			image: adminTable,
			alt: "Página de Contatos consolidada do Admin, com filtros, tabela e paginação.",
			context:
				"A operação também precisava encontrar um pedido específico, combinar critérios e abrir seu detalhe.",
			change:
				"Consulta em página própria, filtros combináveis, colunas ordenáveis, paginação e detalhe sem abandonar a lista.",
			reading:
				"O dashboard responde como está a operação; a tabela permite examinar os registros. São tarefas complementares na navegação lateral.",
			sourcePath: "docs/evidence/admin-consolidation/contacts-desktop.png",
			commit: "df50b86b0554d51dfcc27c4d0c517c2447ac3aec",
		},
		{
			id: "situacao-atual",
			date: "Captura de 24/11/2026",
			title: "Encerramento e retorno ganham significados distintos",
			image: adminCurrent,
			alt: "Dashboard atual com indicadores de encerradas, aguardando entregador e aguardando Loja.",
			context:
				"Com a decisão final da Loja, informar um retorno e encerrar uma solicitação passaram a representar etapas diferentes.",
			change:
				"Indicadores distinguem espera pelo entregador e pela Loja. A distribuição avisa que encerramento automático não equivale à confirmação da Loja.",
			reading:
				"As cores e os rótulos acompanham a regra de negócio. Os valores desta captura são fictícios e não permitem comparar desempenho entre versões.",
			sourcePath: "docs/evidence/app-evolution/images/admin-atual.png",
			commit: adminCaptureCommit,
		},
		{
			id: "tabela-atual",
			date: "Captura de 24/11/2026",
			title: "Menos ruído na consulta",
			image: adminContacts,
			alt: "Contatos atuais do Admin com filtros compactos e um badge de situação por linha.",
			context:
				"O refinamento da tabela buscou reduzir indicadores e estados repetidos, preservando os critérios de consulta.",
			change:
				"Busca e filtros agrupados; badges compactos; uma situação atual por contato. Origem do encerramento e eventos anteriores ficam no detalhe.",
			reading:
				"A captura mostra a aplicação publicada em cenário local isolado. O histórico completo continua acessível sem sobrecarregar cada linha.",
			sourcePath: "docs/evidence/app-evolution/images/admin-contatos-atual.png",
			commit: "841485b2eaae751bac34276f94ce6b8ea0ca6d06",
		},
	],
};
