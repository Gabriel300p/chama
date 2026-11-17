import courier from "@chama/assets/illustrations/apps/entregador-v1.png";
import store from "@chama/assets/illustrations/apps/loja-v2.png";
import courierBase from "@chama/assets/illustrations/apps/motion/entregador-base.webp";
import courierDetail from "@chama/assets/illustrations/apps/motion/entregador-detail.webp";
import storeBase from "@chama/assets/illustrations/apps/motion/loja-base.webp";
import storeDetail from "@chama/assets/illustrations/apps/motion/loja-detail.webp";
import operationBase from "@chama/assets/illustrations/apps/motion/operacao-base.webp";
import operationDetail from "@chama/assets/illustrations/apps/motion/operacao-detail.webp";
import operation from "@chama/assets/illustrations/apps/operacao-v2.png";

export const illustrations = {
	loja: { original: store, base: storeBase, detail: storeDetail, direction: 1 },
	entregador: {
		original: courier,
		base: courierBase,
		detail: courierDetail,
		direction: -1,
	},
	admin: {
		original: operation,
		base: operationBase,
		detail: operationDetail,
		direction: 1,
	},
};
export type IllustrationKey = keyof typeof illustrations;
