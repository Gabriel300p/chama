/** Short reading entries; source diagrams and their original semantics stay intact. */
export const ChapterSummaries: Record<
	string,
	{ message: string; points: string[] }
> = {
	"/product/journey": {
		message: "Um registro conecta o pedido de retorno à conversa declarada.",
		points: [
			"A Loja informa referência, contexto e telefone de retorno.",
			"O Entregador recebe o pedido e confirma somente depois da conversa.",
			"O Admin acompanha desde a criação; não confirma pelo Entregador.",
		],
	},
	"/patterns/return-and-confirm": {
		message: "Ligar e confirmar são ações distintas.",
		points: [
			"Ler a mensagem não altera o atendimento.",
			"O discador oferece um caminho de contato, sem comprovar ligação.",
			"Cancelar ou falhar na confirmação mantém a pendência.",
		],
	},
	"/patterns/operational-support": {
		message: "Apoio é um sinal paralelo, sem encerrar o contato.",
		points: [
			"O Entregador pode pedir apoio na experiência especificada.",
			"Registrar ciência significa que a operação viu o sinal.",
			"Esse fluxo está documentado; sua integração operacional segue pendente.",
		],
	},
	"/patterns/admin-follow-up": {
		message: "A operação consulta fatos e encontra pendências.",
		points: [
			"Filtros combinados ajudam a localizar o contato.",
			"O detalhe reúne responsáveis, contexto e eventos.",
			"Indicadores e listagem acompanham o mesmo serviço demonstrativo.",
		],
	},
	"/patterns/store-availability": {
		message: "Pausar novos contatos preserva o que já existe.",
		points: [
			"Pausa e retomada exigem decisão explícita na especificação.",
			"Contatos e histórico não são apagados pela pausa.",
			"No acesso normal, a API revalida a pausa antes de aceitar um novo contato.",
		],
	},
	"/patterns/states": {
		message: "Cada estado precisa corresponder a um fato conhecido.",
		points: [
			"Contato pendente muda após confirmação explícita da conversa.",
			"Apoio e disponibilidade têm ciclos próprios na especificação.",
			"Não se infere atendimento pela leitura ou pela abertura do discador.",
		],
	},
	"/engineering/architecture": {
		message:
			"Experiências independentes, um serviço demonstrativo compartilhado.",
		points: [
			"Apps compõem telas; UI e assets fornecem apresentação reutilizável.",
			"Dados acessam contratos do domínio; o transporte usa HTTP e SSE.",
			"A API conserva a sessão em memória; cenários explícitos continuam locais.",
		],
	},
};
