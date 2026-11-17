import { DiagramExplorer } from "../../../../shared/components/DiagramExplorer/DiagramExplorer";
import {
	StoreReviewExplanations,
	StoreReviewFlow,
} from "../../../../shared/content/store-review-flow";

function StoreReviewScreen() {
	return (
		<DiagramExplorer
			id="B11"
			title="Retorno e decisão da Loja"
			sheets={[StoreReviewFlow]}
			explanations={StoreReviewExplanations}
		/>
	);
}
export { StoreReviewScreen };
