import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Button } from "../../primitives/Button";

function ExportCsv({
	onExport,
	disabled = false,
}: {
	onExport: () => void;
	disabled?: boolean;
}) {
	return (
		<Button
			type="button"
			variant="secondary"
			className="min-h-12"
			onClick={onExport}
			disabled={disabled}
		>
			<DownloadSimpleIcon aria-hidden="true" />
			Exportar CSV
		</Button>
	);
}
export { ExportCsv };
