import { Feedback } from "@chama/ui/feedback";
import { useId, useState } from "react";

function FeedbackPlayground() {
	const id = useId();
	const [state, setState] = useState("empty");
	const [retried, setRetried] = useState(0);
	return (
		<div
			className={
				'docs-component-demo border border-solid border-(--border) bg-(--card) p-6 my-5 mx-0 [&_label]:block [&_label]:text-size-sm [&_label]:font-semibold [&_select]:block [&_select]:bg-(--card) [&_select]:text-(--foreground) [&_select]:border [&_select]:border-solid [&_select]:border-(--border) [&_select]:py-2.5 [&_select]:px-3 [&_select]:rounded-md [&_select]:my-2 [&_select]:mx-0 [&_select]:min-h-11 [&_select]:max-w-full [&_.ui-input]:bg-(--card) [&_.ui-input]:text-(--foreground) [&_.ui-input]:border-(--chama-ui-border-control) [&_.ui-input[aria-invalid="true"]]:border-(--chama-ui-error) [&_input::placeholder]:text-(--muted-foreground) [&_.ui-input:focus]:border-(--docs-focus) [&_.ui-input:focus]:outline-2 [&_.ui-input:focus]:outline-solid [&_.ui-input:focus]:outline-(--docs-focus) [&_.ui-input:focus]:outline-offset-3 [&_.ui-input:focus]:shadow-none [&_:is(.feedback_p,_.loading-state,_.input-trailing)]:text-(--muted-foreground) [&_.feedback_>_svg]:text-(--central-editorial) [&_.docs-check]:flex [&_.docs-check]:items-center [&_.docs-check]:gap-2 [&_form_label]:mb-2.5 [&_form_p]:text-size-label [&_form_p]:text-(--muted-foreground) [&_form_p]:my-3 [&_form_p]:mx-0 max-600:p-4'
			}
			data-testid="feedback-demo"
		>
			<label htmlFor={id}>Estado demonstrado</label>
			<select
				className={
					'ui-select themed:bg-(--chama-ui-surface) themed:text-(--foreground) themed:border themed:border-solid themed:border-(--chama-ui-border-control) themed:rounded-lg themed:min-h-12 themed:focus:border-(--chama-ui-focus) themed:focus:outline-2 themed:focus:outline-solid themed:focus:outline-(--chama-ui-focus) themed:focus:outline-offset-3 themed:focus:shadow-none themed:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
				}
				id={id}
				value={state}
				onChange={(event) => setState(event.target.value)}
			>
				<option value="empty">Vazio</option>
				<option value="loading">Carregando</option>
				<option value="error">Erro</option>
			</select>
			<div className={"docs-demo-stage mt-6 py-6 px-0"}>
				<Feedback
					loading={state === "loading"}
					error={state === "error"}
					empty="Nenhum contato por aqui"
					retry={() => {
						setRetried(retried + 1);
						setState("loading");
					}}
				/>
			</div>
			<output>
				{retried
					? `Nova tentativa acionada ${retried} vez(es). Carregamento demonstrativo; escolha outro estado para continuar.`
					: "Selecione um estado para explorar a composição real."}
			</output>
		</div>
	);
}
export { FeedbackPlayground };
