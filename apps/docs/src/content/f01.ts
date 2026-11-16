import type { DiagramExplanation, DiagramSheet } from "./diagram-types";
import generated from "./f01.generated.json";

// The generated graph stays independent of editorial explanations and UI state.
const F01Sheets = generated.sheets as DiagramSheet[];
const F01Explanations: Record<string, DiagramExplanation> = {
	"f-start": {
		detail:
			"Loja selecionada e entregador vinculado pelo cenário. A referência é livre.",
		rules: ["RN01", "RN02"],
	},
	"f-open": {
		detail:
			"O destinatário vem do contexto fictício da loja. Não há lista intermediária nem associação derivada do código do pedido.",
		rationale: "Preservar o envio direto previsto no briefing.",
		rules: ["RN01", "RN02"],
	},
	"f-fill": {
		detail:
			"Referência e mensagem; telefone de retorno editável. Nome é opcional. O telefone da loja é distinto do telefone do entregador.",
		rules: ["RN01", "RN07"],
	},
	"f-validate": {
		detail:
			"Disponibilidade, dados e repetição são detalhados em F01.2, com caminhos de correção, espera e consulta.",
		continuation: {
			sheet: "F01.2",
			node: "d-start",
			label: "Abrir validação e duplicidade",
		},
	},
	"f-send": {
		detail:
			"O envio e seus resultados são detalhados em F01.3. Confirmar somente depois de criar o registro.",
		rules: ["RN03"],
		continuation: {
			sheet: "F01.3",
			node: "r-from",
			label: "Abrir resultado e recuperação",
		},
	},
	"f-watch": {
		detail:
			"A loja acompanha o contato pendente. Salvar contato habitual, quando cabível, é uma preferência separada da solicitação.",
		rules: ["RN03", "D05–D08"],
	},
	"f-end": {
		detail:
			"Solicitação criada. A confirmação de criação não significa conversa realizada pelo entregador.",
		rules: ["RN03", "P01"],
	},
	"d-start": {
		detail:
			"A loja solicitou envio no formulário. Nenhum novo contato foi criado nesta página.",
	},
	"d-available": {
		detail:
			"Se disponível, validar os dados. Se pausada, informar o impedimento e preservar o rascunho, aguardando retomada.",
		rationale:
			"A pausa bloqueia novos envios sem apagar o contexto já preenchido.",
		rules: ["D11–D12", "D29"],
	},
	"d-valid": {
		detail:
			"Referência 1–40; mensagem 5–500; nome opcional até 60. Telefone com DDD, 10–11 dígitos. Primeiro inválido recebe foco.",
		rationale:
			"Validar preenchimento melhora a utilidade do contato sem consultar a existência do pedido.",
		rules: ["RN01", "RN07"],
	},
	"d-duplicate": {
		detail:
			"Comparar pendentes da mesma loja pela referência literal, retirando apenas espaços nas pontas. Preservar caixa e zeros: “001” ≠ “1”; “ABC” ≠ “abc”; “0” é válido.",
		rationale: "A referência não é uma chave validada em base externa.",
		rules: ["RN01", "D05–D08"],
	},
	"d-send": {
		detail:
			"Dados válidos e revisão de repetição concluída. Seguir para processamento e resultado.",
		continuation: {
			sheet: "F01.3",
			node: "r-from",
			label: "Seguir para envio em F01.3",
		},
	},
	"d-paused": {
		detail:
			"Explicar a indisponibilidade e manter o rascunho e os contatos anteriores.",
		rules: ["D11–D12", "D29"],
	},
	"d-wait": {
		detail:
			"Aguardar retomada. Novos envios permanecem bloqueados durante a pausa; o rascunho é preservado.",
		rules: ["D29"],
	},
	"d-correct": {
		detail:
			"Indicar campos inválidos, preservar os demais e direcionar o foco ao primeiro erro após a tentativa de envio.",
		rules: ["RN01", "RN07"],
	},
	"d-back": {
		detail:
			"Voltar ao formulário para corrigir os dados, preservando o preenchimento válido.",
		continuation: {
			sheet: "F01.1",
			node: "f-fill",
			label: "Voltar ao formulário em F01.1",
		},
	},
	"d-choice": {
		detail:
			"Consultar o contato existente não cria outro registro e preserva o rascunho. Enviar novamente é uma escolha consciente de criar outra solicitação.",
		rationale:
			"Uma repetição pode ser um contato já aberto ou uma necessidade de novo envio. Reenvio consciente é diferente de recuperar a mesma tentativa.",
		rules: ["D05–D08"],
	},
	"d-consult": {
		detail:
			"Abrir o contato já existente. Não criar solicitação e preservar o rascunho.",
		rules: ["D05–D08"],
	},
	"d-no-new": {
		detail:
			"Consulta concluída sem novo contato. O rascunho permanece disponível.",
	},
	"r-from": {
		detail:
			"Continuidade da validação e revisão de repetição. A disponibilidade é revalidada ao efetivar o envio.",
		continuation: {
			sheet: "F01.2",
			node: "d-send",
			label: "Consultar origem em F01.2",
		},
	},
	"r-process": {
		detail:
			"Revalidar disponibilidade da loja, processar envio e bloquear clique repetido durante o processamento.",
		rationale:
			"Um clique não é evidência de registro; a confirmação depende do serviço.",
		rules: ["RN03", "D29"],
	},
	"r-result": {
		detail:
			"Distinguir criação confirmada, falha conhecida ou loja pausada, e ausência de resposta conclusiva. Somente a criação confirmada libera o acompanhamento.",
		rationale: "Falha e incerteza não exibem sucesso antecipado.",
		rules: ["RN03"],
	},
	"r-created": {
		detail:
			"Disponibilizar o registro confirmado como contato pendente. A notificação prevista é interna e simulada, sem envio externo.",
		rules: ["RN03", "RN04", "P04"],
	},
	"r-known-failure": {
		detail:
			"Informar a falha ou pausa e preservar o rascunho. Uma loja pausada precisa estar disponível antes de tentar novamente.",
		rules: ["RN03", "D29"],
	},
	"r-uncertain": {
		detail:
			"Sem resposta conclusiva, preservar os dados e oferecer nova tentativa sem afirmar criação ou ausência do registro.",
		rationale: "Recuperar o mesmo envio precisa evitar duplicação.",
		rules: ["RN03"],
	},
	"r-watch": {
		detail:
			"Mostrar acompanhamento e oferecer salvar contato habitual quando cabível. “Agora não” e falha ao salvar não desfazem o pedido.",
		rules: ["RN03", "D05–D08"],
	},
	"r-retry": {
		detail:
			"Retornar ao processamento desta página reconhecendo o mesmo envio para impedir duplicação. Reenvio consciente é outra solicitação.",
		rules: ["RN03", "D05–D08"],
		continuation: {
			sheet: "F01.3",
			node: "r-process",
			label: "Retomar processamento do mesmo envio",
		},
	},
	"r-complete": {
		detail:
			"Retornar ao percurso principal com a solicitação criada e disponível para acompanhamento.",
		continuation: {
			sheet: "F01.1",
			node: "f-watch",
			label: "Voltar ao acompanhamento em F01.1",
		},
	},
};
const F01SheetLabels = [
	"Percurso principal",
	"Validação e duplicidade",
	"Resultado e recuperação",
];
export { F01Sheets, F01Explanations, F01SheetLabels };
