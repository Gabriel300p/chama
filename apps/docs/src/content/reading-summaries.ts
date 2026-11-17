/** Stable editorial summaries. Feature-by-feature reconciliation belongs to the final delivery review. */
export const ReadingSummaries: Record<string, readonly string[]> = {
	"/engineering/central": [
		"Todos os grupos começam fechados; a pessoa escolhe o que expandir.",
		"Páginas e exemplos carregam sob demanda, preservando as URLs e a direção visual.",
		"Antes/depois e medições distinguem melhorias verificadas de hipóteses.",
	],
	"/product/overview": [
		"Um pedido de retorno reúne quem chamou, o assunto e o telefone da loja.",
		"Loja, Entregador e Operação compartilham o contexto, com tarefas diferentes.",
		"O produto organiza o contato; a resolução da entrega acontece entre as pessoas.",
	],
	"/product/journey": [
		"A Loja registra a necessidade de conversar e acompanha a solicitação.",
		"O Entregador lê o contexto, retorna e confirma quando houve conversa.",
		"A Operação acompanha o mesmo contato desde a criação.",
	],
	"/product/decisions": [
		"Referência livre: o envio não depende de consultar uma base externa de pedidos.",
		"Destino definido: a solicitação chega ao entregador vinculado à loja.",
		"Confirmação humana: abrir o discador não comprova que houve conversa.",
	],
	"/engineering/process": [
		"A IA participa da exploração, da implementação e das verificações.",
		"Gabriel define a direção, revisa alternativas e decide o que permanece.",
		"O produto atual usa regras programadas; chat com IA continua em exploração no backlog.",
	],
	"/engineering/technologies": [
		"O inventário identifica a função e o uso de cada tecnologia no código examinado.",
		"Versões declaradas e resolvidas são vinculadas ao manifesto e lockfile de cada fonte.",
		"Infraestrutura e APIs do navegador têm registro próprio, com seus limites operacionais.",
	],
	"/engineering/architecture": [
		"Cada app cuida de uma experiência; UI e assets são reutilizados.",
		"Dados e domínio separam acesso, contratos e regras da apresentação.",
		"Uma API demonstrativa compartilha os contatos por HTTP e atualizações por SSE.",
	],
	"/product/delivery": [
		"Explore os três apps para percorrer uma solicitação de retorno.",
		"Confira as evidências junto de seus cenários e revisões de origem.",
		"O backlog distingue novas possibilidades do que já pode ser explorado hoje.",
	],
	"/brand": [
		"Uma assinatura aberta e arredondada traduz a proximidade da marca.",
		"Cor, tipografia e componentes transformam a identidade em interface.",
		"Os capítulos reúnem regras, aplicações e arquivos do kit atual.",
	],
};
