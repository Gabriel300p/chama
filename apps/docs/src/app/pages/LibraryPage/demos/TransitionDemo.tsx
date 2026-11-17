import { Button } from "@chama/ui/button";
import { StateTransition } from "@chama/ui/state-transition";

import { useState } from "react";

export function TransitionDemo() {
	const [state, setState] = useState("pending");
	return (
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
		>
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
			<div className={"docs-demo-stage mt-6 py-6 px-0"}>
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
