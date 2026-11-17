import type { DiagramExplanation } from "./diagram-types";

const ExpandedExplanations: Record<string, DiagramExplanation> = {
	"F02.1/pending": {
		detail:
			"Se houver pendentes, o mais antigo orienta o destaque inicial. Sem pendentes, explicar a ausência e manter acesso aos atendidos.",
		rules: ["P03"],
	},
	"F02.1/choose": {
		detail:
			"Uma escolha manual prevalece durante a leitura. Novas solicitações atualizam a lista e um aviso discreto, sem substituir o contato escolhido.",
	},
	"F02.1/dial": {
		detail:
			"Abrir o discador não comprova ligação realizada nem atende o contato. Ao retornar, preservar leitura e reconciliar a situação.",
		rules: ["P01", "RN07"],
	},
	"F02.2/confirm": {
		detail:
			"Cancelar mantém pendente. Confirmar envia uma ação ao mock, sem depender de apoio ou ciência do Admin.",
		rules: ["P01", "D25"],
	},
	"F02.2/success": {
		detail:
			"Só mostrar Atendida após resposta confirmada. Falha preserva pendência e oferece recuperação sem gerar evento extra.",
		rules: ["RN03", "P01"],
	},
	"F03/ack": {
		detail:
			"Ciência é opcional e registra ator e horário. Não comprova ajuda externa nem atende o contato.",
		rules: ["D25"],
	},
	"F03/talk": {
		detail:
			"A conversa pode ser confirmada com ou sem apoio e com ou sem ciência. Ao atender, os sinais deixam de exigir ação e os eventos são preservados.",
		rules: ["P01", "D25"],
	},
	"F04.1/filter": {
		detail:
			"Referência, status, loja e entregador combinam seus resultados. Combinação sem vínculo fica vazia, sem alteração silenciosa. Limpar filtros restaura o estado inicial.",
		rules: ["RN01", "RN06", "D26"],
	},
	"F04.1/found": {
		detail:
			"Consulta válida pode não ter resultados. Falha precisa de explicação e recuperação próprias; não deve parecer uma lista vazia.",
		rules: ["RN05", "RN06"],
	},
	"F04.2/action": {
		detail:
			"Quando cabível, o Admin pode registrar ciência opcional ou alterar a disponibilidade de uma loja. Concluir ou cancelar permite retomar o detalhe.",
		rules: ["D25", "D29"],
	},
	"F04.2/restore": {
		detail:
			"Fechar o detalhe restaura busca, filtros, foco e posição da lista. Falhas preservam o contexto de consulta.",
		rules: ["D26"],
	},
	"F05/confirm": {
		detail:
			"Escolher uma loja e confirmar ou cancelar explicitamente. Cancelamento mantém o estado anterior.",
		rules: ["D29"],
	},
	"F05/success": {
		detail:
			"A mudança só aparece confirmada após sucesso do mock. Falha mantém a disponibilidade anterior e permite recuperar sem eventos duplicados.",
		rules: ["D29"],
	},
	"A02/mock": {
		detail:
			"No acesso normal, os apps consultam a mesma API demonstrativa por HTTP e recebem mudanças por SSE. A memória pertence ao servidor; apenas cenários explícitos de demonstração permanecem locais por app. O desenho preserva as responsabilidades da proposta original.",
		rules: ["RN03", "RN04", "RN09"],
	},
	"S01/attended": {
		detail:
			"Atendimento representa conversa declarada pelo Entregador. Apoio e ciência possuem ciclo paralelo e não substituem essa declaração.",
		rules: ["P01", "D25"],
	},
	"S02/paused": {
		detail:
			"A pausa bloqueia novos envios da loja escolhida. Rascunho, contatos anteriores e disponibilidade das outras lojas permanecem.",
		rules: ["D29"],
	},
	"S03/fresh": {
		detail:
			"Uma resposta atualizada com zero registros é uma consulta válida. Não esconder falha de consulta atrás de uma lista vazia.",
	},
};
export { ExpandedExplanations };
