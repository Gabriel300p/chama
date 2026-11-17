import type { DiagramExplanation, DiagramSheet } from "./diagram-types";

const StoreReviewFlow: DiagramSheet = {
	id: "B11",
	title: "Do retorno à decisão da Loja",
	description: "Fluxo vigente após a revisão de B11.",
	entry: "Selecione uma etapa para conferir responsável, regra e prazo.",
	source: "docs/product/briefing-finalizacao-contato.md",
	sha256: "7fa5e264c060f5e43a228bde21e1e0d83aadc9a64be389cedc022010f488a8d6",
	bounds: { x: 0, y: 0, width: 1000, height: 570 },
	lanes: [],
	references: [],
	nodes: [
		{
			id: "pending",
			label: "Aguardando\nentregador",
			x: 30,
			y: 50,
			tone: "input",
		},
		{
			id: "review",
			label: "Retorno informado\nAguardando Loja",
			x: 355,
			y: 50,
			tone: "decision",
		},
		{
			id: "finalize",
			label: "Loja finaliza\nDescrição opcional",
			x: 730,
			y: 50,
			tone: "success",
		},
		{
			id: "automatic",
			label: "Encerramento automático\nLoja não confirmou",
			x: 730,
			y: 235,
			tone: "system",
		},
		{
			id: "dismiss",
			label: "Loja dispensa\nDescrição obrigatória",
			x: 30,
			y: 235,
			tone: "system",
		},
		{
			id: "reopen",
			label: "Loja reabre\nDescrição obrigatória",
			x: 355,
			y: 435,
			tone: "input",
		},
	].map((node) => ({
		...node,
		width: 235,
		height: 90,
		lane: "",
		kind: "action" as const,
		end: false,
		labelBox: null,
	})),
	edges: [
		{
			id: "confirm",
			source: "pending",
			target: "review",
			label: "Deslize direto",
			exit: { x: 1, y: 0.5 },
			entry: { x: 0, y: 0.5 },
			points: [],
		},
		{
			id: "decide",
			source: "review",
			target: "finalize",
			label: "Sem mais retorno",
			exit: { x: 1, y: 0.5 },
			entry: { x: 0, y: 0.5 },
			points: [],
		},
		{
			id: "expire",
			source: "review",
			target: "automatic",
			label: "24h sem decisão",
			exit: { x: 1, y: 0.8 },
			entry: { x: 0, y: 0.5 },
			points: [
				{ x: 660, y: 122 },
				{ x: 660, y: 280 },
			],
		},
		{
			id: "dispense",
			source: "pending",
			target: "dismiss",
			label: "Não precisa mais",
			exit: { x: 0.5, y: 1 },
			entry: { x: 0.5, y: 0 },
			points: [],
		},
		{
			id: "review-reopen",
			source: "review",
			target: "reopen",
			label: "Antes de vencer",
			exit: { x: 0.5, y: 1 },
			entry: { x: 0.5, y: 0 },
			points: [],
		},
		{
			id: "final-reopen",
			source: "finalize",
			target: "reopen",
			label: "Até 24h do encerramento",
			exit: { x: 1, y: 0.5 },
			entry: { x: 1, y: 0.5 },
			points: [
				{ x: 985, y: 95 },
				{ x: 985, y: 480 },
			],
		},
		{
			id: "auto-reopen",
			source: "automatic",
			target: "reopen",
			label: "Até 24h do encerramento",
			exit: { x: 0.5, y: 1 },
			entry: { x: 1, y: 0.3 },
			points: [
				{ x: 847, y: 390 },
				{ x: 660, y: 390 },
				{ x: 660, y: 462 },
			],
		},
		{
			id: "dismiss-reopen",
			source: "dismiss",
			target: "reopen",
			label: "Até 24h do encerramento",
			exit: { x: 0.5, y: 1 },
			entry: { x: 0, y: 0.5 },
			points: [{ x: 147, y: 480 }],
		},
		{
			id: "back",
			source: "reopen",
			target: "pending",
			label: "",
			exit: { x: 0, y: 0.8 },
			entry: { x: 0, y: 0.5 },
			points: [
				{ x: 10, y: 507 },
				{ x: 10, y: 95 },
			],
		},
	],
	annotations: [
		{
			id: "time",
			title: "Prazos corridos",
			body: "24 horas desde o deslize para decidir. Qualquer encerramento admite reabertura em até 24 horas inclusivas de sua data original.",
		},
		{
			id: "roles",
			title: "Responsabilidade",
			body: "Entregador informa. Loja decide. Sistema encerra por prazo. Admin consulta estados, origem e histórico.",
		},
	],
};
const StoreReviewExplanations: Record<string, DiagramExplanation> = {
	pending: {
		detail:
			"A solicitação está na fila do entregador. A Loja pode dispensar o retorno com descrição obrigatória; não é registrada uma conversa.",
	},
	review: {
		detail:
			"O deslize foi salvo e o contato saiu da fila do entregador. A Loja tem 24 horas desde essa confirmação para finalizar ou reabrir. O sistema não exige resolver toda a entrega.",
	},
	finalize: {
		detail:
			"A Loja confirma que não precisa de mais retorno sobre este assunto. Descrição opcional, até 500 caracteres. O horário do entregador continua sendo usado no tempo até retorno.",
	},
	automatic: {
		detail:
			"Ao vencer o prazo, o sistema registra Loja não confirmou. Não é aceite da Loja. Uma varredura tardia preserva o horário da data limite original e não amplia a janela de reabertura.",
	},
	dismiss: {
		detail:
			"Antes do deslize, a Loja pode informar que não precisa mais de retorno. A descrição é obrigatória. Retira da fila sem contar conversa.",
	},
	reopen: {
		detail:
			"Descrição obrigatória. A solicitação volta para o entregador com o mesmo ID, criação e histórico. O próximo deslize inicia outro prazo de 24 horas. O mesmo caminho vale para encerramentos do fluxo anterior dentro da janela.",
	},
};
export { StoreReviewFlow, StoreReviewExplanations };
