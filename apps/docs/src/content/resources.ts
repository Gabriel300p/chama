import requestZip from "../../../../docs/entrega-chama/diagramas-v04/chama-marco-01.zip?url";
import requestPdf from "../../../../docs/entrega-chama/diagramas-v04/f01-solicitar-contato.pdf?url";
import courierPdf from "../../../../docs/entrega-chama/marco-02/pacotes/entregador.pdf?url";
import courierZip from "../../../../docs/entrega-chama/marco-02/pacotes/entregador.zip?url";
import journeyPdf from "../../../../docs/entrega-chama/marco-02/pacotes/jornadas.pdf?url";
import journeyZip from "../../../../docs/entrega-chama/marco-02/pacotes/jornadas.zip?url";
import adminPdf from "../../../../docs/entrega-chama/marco-02/pacotes/operacao.pdf?url";
import adminZip from "../../../../docs/entrega-chama/marco-02/pacotes/operacao.zip?url";

const Resources = {
	V00: { pdf: journeyPdf, zip: journeyZip },
	F01: { pdf: requestPdf, zip: requestZip },
	F02: { pdf: courierPdf, zip: courierZip },
	F04: { pdf: adminPdf, zip: adminZip },
};
export { Resources };
