import { F01Explanations, F01SheetLabels, F01Sheets } from "../content/f01";
import { DiagramExplorer } from "./DiagramExplorer/DiagramExplorer";

function F01Explorer() {
	return (
		<DiagramExplorer
			sheets={F01Sheets}
			explanations={F01Explanations}
			labels={F01SheetLabels}
			title="F01 · Solicitar contato"
			id="F01"
		/>
	);
}
export { F01Explorer };
