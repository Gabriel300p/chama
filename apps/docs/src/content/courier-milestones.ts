export const courierMilestones = [
	{
		id: "primeiras-interfaces",
		title: "01 / Organizar o retorno",
		revisionId: "clara",
		problem:
			"Mensagem, telefone e fila precisavam caber em uma leitura rápida.",
		change:
			"Exploramos interfaces claras e escuras, com um contato em destaque e a fila logo abaixo.",
		reason:
			"Começar pela tarefa de retornar o contato. A linguagem visual ainda estava em exploração.",
	},
	{
		id: "hierarquia",
		title: "02 / Ajustar o peso da informação",
		revisionId: "b",
		problem:
			"Loja, pedido, espera e observação disputavam a atenção no mesmo card.",
		change:
			"A composição B destacou a espera. Depois, redistribuímos o peso entre tempo, mensagem e ações.",
		reason:
			"O tempo sinaliza prioridade; a mensagem explica o motivo do retorno.",
	},
	{
		id: "carrossel",
		title: "03 / Retomar a direção escolhida",
		revisionId: "restaurado",
		problem:
			"Uma revisão no React se afastou da composição que Gabriel queria continuar.",
		change:
			"Retomamos o carrossel e mantivemos a gaveta de notificações. A alternativa com luz laranja foi descartada.",
		reason:
			"Preservar a direção escolhida e aproveitar o que fazia sentido da nova exploração, sem substituir tudo.",
		quote: "Deixe a gaveta de notificações.",
	},
	{
		id: "confirmacao",
		title: "04 / Separar navegar de confirmar",
		revisionId: "hierarquia-card",
		problem:
			"Navegar, ligar e confirmar eram ações próximas, com efeitos diferentes.",
		change:
			"A troca de card ficou mais ágil. Ligar e confirmar foram alinhados; o deslize ganhou estados de carregamento, erro e sucesso.",
		reason:
			"Somente a confirmação explícita encerra a solicitação. Trocar o card ou abrir o discador mantém a pendência.",
	},
	{
		id: "acompanhamento",
		title: "05 / Dar um lugar para cada aviso",
		revisionId: "notificacoes",
		problem:
			"Ao abrir um aviso, ele ficava opaco, sem uma organização clara para a leitura.",
		change:
			"Separamos Não lidas e Lidas. Novos avisos ganharam um toast e um pulso breve no sino.",
		reason:
			"Ler um aviso não confirma a conversa. O limite de espera alerta sem criar uma segunda notificação.",
	},
	{
		id: "versao-atual",
		title: "06 / Reduzir ruído e esclarecer os horários",
		revisionId: "cinza-brasilia",
		problem:
			"Controles de demonstração disputavam espaço com a tarefa. Os horários dependiam do fuso do navegador.",
		change:
			"Removemos o rodapé, neutralizamos o foco e ajustamos os espaços. As recentes passaram a mostrar horários e datas de Brasília.",
		reason:
			"Concentrar a atenção no contato e deixar claro qual fuso está sendo exibido.",
	},
	{
		id: "fechamento",
		title: "07 / Confiar no estado",
		revisionId: "fechamento",
		problem:
			"Uma falha de atualização acumulava avisos e a área vazia continuava dizendo que estava tudo em dia.",
		change:
			"A abertura ganhou skeleton, a instalação ficou acessível e uma cena própria distingue recuperação de uma fila vazia saudável.",
		reason:
			"Preservar as conversas e o foco durante oscilações. O estado do servidor comprova a confirmação; a instalação e o push exigem teste nos aparelhos.",
	},
] as const;
