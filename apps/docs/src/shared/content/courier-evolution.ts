// Captures and their provenance are owned by the documentary manifest.

import image1 from "../../../../../docs/evidence/entregador-evolution/images/01-inicial.png";
import image2 from "../../../../../docs/evidence/entregador-evolution/images/02-clara.png";
import image3 from "../../../../../docs/evidence/entregador-evolution/images/03-noturno.png";
import image4 from "../../../../../docs/evidence/entregador-evolution/images/04-a.png";
import image5 from "../../../../../docs/evidence/entregador-evolution/images/05-b.png";
import image6 from "../../../../../docs/evidence/entregador-evolution/images/06-hierarquia.png";
import image7 from "../../../../../docs/evidence/entregador-evolution/images/07-vidro.png";
import image8 from "../../../../../docs/evidence/entregador-evolution/images/08-carrossel.png";
import image9 from "../../../../../docs/evidence/entregador-evolution/images/09-acabamento.png";
import image10 from "../../../../../docs/evidence/entregador-evolution/images/10-continuo.png";
import image11 from "../../../../../docs/evidence/entregador-evolution/images/11-integrado.png";
import image12 from "../../../../../docs/evidence/entregador-evolution/images/12-drawer.png";
import image13 from "../../../../../docs/evidence/entregador-evolution/images/13-glow.png";
import image14 from "../../../../../docs/evidence/entregador-evolution/images/14-react.png";
import image15 from "../../../../../docs/evidence/entregador-evolution/images/15-restaurado.png";
import image16 from "../../../../../docs/evidence/entregador-evolution/images/16-card-deck.png";
import image17 from "../../../../../docs/evidence/entregador-evolution/images/17-lista-em-foco.png";
import image18 from "../../../../../docs/evidence/entregador-evolution/images/18-gesto-rapido.png";
import image19 from "../../../../../docs/evidence/entregador-evolution/images/19-deslize.png";
import image20 from "../../../../../docs/evidence/entregador-evolution/images/20-hierarquia-card.png";
import image21 from "../../../../../docs/evidence/entregador-evolution/images/21-respiro.png";
import image22 from "../../../../../docs/evidence/entregador-evolution/images/22-brand.png";
import image23 from "../../../../../docs/evidence/entregador-evolution/images/23-secoes.png";
import image24 from "../../../../../docs/evidence/entregador-evolution/images/24-historico.png";
import image25 from "../../../../../docs/evidence/entregador-evolution/images/25-notificacoes.png";
import image26 from "../../../../../docs/evidence/entregador-evolution/images/26-cinza-brasilia.png";
import image27 from "../../../../../docs/evidence/entregador-evolution/images/27-recuperacao.png";
import manifest from "../../../../../docs/evidence/entregador-evolution/manifest.json";

const images: Record<string, string> = {
	fechamento: image27,
	inicial: image1,
	clara: image2,
	noturno: image3,
	a: image4,
	b: image5,
	hierarquia: image6,
	vidro: image7,
	carrossel: image8,
	acabamento: image9,
	continuo: image10,
	integrado: image11,
	drawer: image12,
	glow: image13,
	react: image14,
	restaurado: image15,
	"card-deck": image16,
	"lista-em-foco": image17,
	"gesto-rapido": image18,
	deslize: image19,
	"hierarquia-card": image20,
	respiro: image21,
	brand: image22,
	secoes: image23,
	historico: image24,
	notificacoes: image25,
	"cinza-brasilia": image26,
};

export const revisions = manifest.entries.map((revision) => {
	const image = images[revision.id];
	if (!image) throw new Error(`Missing evolution capture: ${revision.id}`);
	return { ...revision, image };
});
export type EvolutionRevision = (typeof revisions)[number];
export const currentRevision = revisions[revisions.length - 1];
export const archiveGroups = [
	{ id: "initial", title: "Primeiras interfaces" },
	{ id: "exploration", title: "Composições e alternativas" },
	{ id: "react", title: "Carrossel no React e refinamentos" },
] as const;
