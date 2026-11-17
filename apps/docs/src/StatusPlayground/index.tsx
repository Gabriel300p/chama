import { Status } from "@chama/ui/status";
import { useId, useState } from "react";

function StatusPlayground() {
	const id = useId();
	const [status, setStatus] = useState<"pending" | "attended">("pending");
	return (
		<div className="docs-component-demo" data-testid="status-demo">
			<label htmlFor={id}>Situação demonstrada</label>
			<select
				id={id}
				value={status}
				onChange={(event) => setStatus(event.target.value as typeof status)}
			>
				<option value="pending">pending</option>
				<option value="attended">attended</option>
			</select>
			<div className="docs-demo-stage" aria-live="polite">
				<Status status={status} />
			</div>
			<p>A seleção altera somente a demonstração visual.</p>
		</div>
	);
}
export { StatusPlayground };
