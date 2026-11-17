import { Button } from "@chama/ui/button";
import { StateTransition } from "@chama/ui/state-transition";

import { useState } from "react";

export function TransitionDemo() {
	const [state, setState] = useState("pending");
	return (
		<div className="docs-component-demo">
			<Button
				type="button"
				onClick={() =>
					setState((current) =>
						current === "pending" ? "attended" : "pending",
					)
				}
			>
				Alternar conteúdo
			</Button>
			<div className="docs-demo-stage">
				<StateTransition identity={state}>
					<p>
						{state === "pending" ? "Aguardando retorno" : "Conversa confirmada"}
					</p>
				</StateTransition>
			</div>
			<output aria-live="polite">
				Estado demonstrado:{" "}
				{state === "pending" ? "aguardando retorno" : "conversa confirmada"}.
			</output>
		</div>
	);
}
