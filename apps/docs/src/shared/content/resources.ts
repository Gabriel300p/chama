import requestZip from "../../../../../docs/entrega-chama/diagramas-v04/chama-marco-01.zip?url";
import requestPdf from "../../../../../docs/entrega-chama/diagramas-v04/f01-solicitar-contato.pdf?url";
import architecturePdf from "../../../../../docs/entrega-chama/marco-02/pacotes/arquitetura.pdf?url";
import architectureZip from "../../../../../docs/entrega-chama/marco-02/pacotes/arquitetura.zip?url";
import courierPdf from "../../../../../docs/entrega-chama/marco-02/pacotes/entregador.pdf?url";
import courierZip from "../../../../../docs/entrega-chama/marco-02/pacotes/entregador.zip?url";
import statesPdf from "../../../../../docs/entrega-chama/marco-02/pacotes/estados.pdf?url";
import statesZip from "../../../../../docs/entrega-chama/marco-02/pacotes/estados.zip?url";
import journeyPdf from "../../../../../docs/entrega-chama/marco-02/pacotes/jornadas.pdf?url";
import journeyZip from "../../../../../docs/entrega-chama/marco-02/pacotes/jornadas.zip?url";
import adminPdf from "../../../../../docs/entrega-chama/marco-02/pacotes/operacao.pdf?url";
import adminZip from "../../../../../docs/entrega-chama/marco-02/pacotes/operacao.zip?url";

const Resources = {
	A: { pdf: architecturePdf, zip: architectureZip },
	S: { pdf: statesPdf, zip: statesZip },
	V00: { pdf: journeyPdf, zip: journeyZip },
	F01: { pdf: requestPdf, zip: requestZip },
	F02: { pdf: courierPdf, zip: courierZip },
	F04: { pdf: adminPdf, zip: adminZip },
};
export { Resources };
