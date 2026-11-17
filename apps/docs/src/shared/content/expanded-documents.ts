import architecture from "../../../../../docs/architecture/public-demo.md?raw";
import f02 from "../../../../../docs/entrega-chama/marco-02/conteudo/f02.md?raw";
import f03 from "../../../../../docs/entrega-chama/marco-02/conteudo/f03.md?raw";
import f04 from "../../../../../docs/entrega-chama/marco-02/conteudo/f04.md?raw";
import f05 from "../../../../../docs/entrega-chama/marco-02/conteudo/f05.md?raw";
import s01 from "../../../../../docs/entrega-chama/marco-02/conteudo/s01.md?raw";
import s02 from "../../../../../docs/entrega-chama/marco-02/conteudo/s02.md?raw";
import s03 from "../../../../../docs/entrega-chama/marco-02/conteudo/s03.md?raw";
import journeys from "../../../../../docs/entrega-chama/marco-02/jornadas.md?raw";
import { Resources } from "./resources";

interface ExpandedDocument {
	id: string;
	title: string;
	category: string;
	description: string;
	sheets: string[];
	body: string;
	related: string[];
	rules: string[];
	sourceId: string;
	resources: { pdf: string; zip: string };
}
const ExpandedDocuments: Record<string, ExpandedDocument> = {
	"/product/journey": {
		id: "Jornada",
		title: "Um contato, três perspectivas",
		category: "Produto / Jornada e blueprint",
		description:
			"Da ocorrência ao retorno: etapas, responsabilidades e camadas que sustentam o serviço.",
		sheets: ["V00", "B01"],
		body: journeys,
		related: ["F01", "F02", "F03", "F04", "F05", "A02"],
		rules: ["RN01–RN09", "P01", "D25"],
		sourceId: "419e735a39f681d1b9dcc15d59ca90c1",
		resources: Resources.V00,
	},
	"/patterns/return-and-confirm": {
		id: "F02",
		title: "Retornar e confirmar conversa",
		category: "Experiência de uso / Entregador",
		description:
			"Ler o contexto, retornar à loja e declarar a conversa, preservando a leitura e a pendência nas alternativas.",
		sheets: ["F02.1", "F02.2"],
		body: f02,
		related: ["F01", "F03", "S01", "S03", "A03"],
		rules: ["RN03", "RN04", "RN07", "P01", "P03", "D25"],
		sourceId: "419e735a39f68116815cd718be998f9b",
		resources: Resources.F02,
	},
	"/patterns/operational-support": {
		id: "F03",
		title: "Apoio e ciência",
		category: "Experiência de uso / Operação e Entregador",
		description:
			"Sinais opcionais e únicos, em paralelo ao atendimento e preservados no histórico.",
		sheets: ["F03"],
		body: f03,
		related: ["F02.2", "F04.2", "S01"],
		rules: ["P01", "D25", "D29"],
		sourceId: "419e735a39f68107afbcf77f8e064ddc",
		resources: Resources.F02,
	},
	"/patterns/admin-follow-up": {
		id: "F04",
		title: "Acompanhar na operação",
		category: "Experiência de uso / Admin",
		description:
			"Localizar contatos com filtros combinados, inspecionar fatos e voltar à consulta preservando o contexto.",
		sheets: ["F04.1", "F04.2"],
		body: f04,
		related: ["F03", "F05", "S03", "A01"],
		rules: ["RN05", "RN06", "RN07", "RN09", "D26"],
		sourceId: "419e735a39f6819e968cf15f535fda5a",
		resources: Resources.F04,
	},
	"/patterns/store-availability": {
		id: "F05",
		title: "Disponibilidade da loja",
		category: "Experiência de uso / Admin",
		description:
			"Pausar ou retomar uma loja com confirmação explícita, sem apagar rascunho, contatos ou histórico.",
		sheets: ["F05"],
		body: f05,
		related: ["F01.2", "F04.2", "S02"],
		rules: ["D29"],
		sourceId: "419e735a39f681989aabd54a1700c574",
		resources: Resources.F04,
	},
	"/engineering/architecture": {
		id: "Arquitetura",
		title: "Arquitetura e responsabilidades",
		category: "Engenharia",
		description:
			"Três experiências, código reutilizável e contratos de comportamento conectados ao workspace atual.",
		sheets: ["A01", "A02", "A03"],
		body: architecture,
		related: ["V00", "F02.2", "S01", "S03", "E01", "E03", "E06"],
		rules: ["RN03", "RN04", "RN09", "D31", "D32"],
		sourceId: "419e735a39f681e2841cf2dec947deba",
		resources: Resources.A,
	},
	"/patterns/states": {
		id: "Estados",
		title: "Estados e transições",
		category: "Experiência de uso / Comportamento",
		description:
			"Contato e apoio, disponibilidade e consulta têm ciclos próprios. As transições dependem de fatos registrados.",
		sheets: ["S01", "S02", "S03"],
		body: [s01, s02, s03]
			.map((text) => text.replace(/^# /, "## "))
			.join("\n\n"),
		related: ["F02.2", "F03", "F05", "F04.1", "A03"],
		rules: ["P01", "D25", "D29"],
		sourceId: "419e735a39f68103b31fe180d1a4ab82",
		resources: Resources.S,
	},
};
export { ExpandedDocuments };
