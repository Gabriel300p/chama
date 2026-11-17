import { downloadCsv, serializeCsv } from "@chama/ui/csv";
import { ExportCsv } from "@chama/ui/export-csv";
import { useState } from "react";

function ExportDemo() {
	const [empty, setEmpty] = useState(false);
	return (
		<div className="docs-component-demo">
			<label className="docs-checkbox">
				<input
					type="checkbox"
					checked={empty}
					onChange={(e) => setEmpty(e.target.checked)}
				/>
				Sem dados para exportar
			</label>
			<ExportCsv
				disabled={empty}
				onExport={() =>
					downloadCsv(
						serializeCsv(
							[
								{ reference: "Exemplo A", message: 'Mensagem com "aspas"' },
								{ reference: "Exemplo B", message: "=1+1" },
							],
							[
								{
									id: "reference",
									label: "Referência",
									value: (row) => row.reference,
								},
								{
									id: "message",
									label: "Mensagem",
									value: (row) => row.message,
								},
							],
						),
						"exemplo-central.csv",
					)
				}
			/>
			<p className="docs-note">
				Exporta dois exemplos fictícios. Inclui aspas e texto iniciado por
				fórmula para demonstrar o tratamento do CSV.
			</p>
		</div>
	);
}
export { ExportDemo };
