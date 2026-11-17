import { Feedback } from "@chama/ui/feedback";
import { useId, useState } from "react";

function FeedbackPlayground() {
	const id = useId();
	const [state, setState] = useState("empty");
	const [retried, setRetried] = useState(0);
	return (
		<div className="docs-component-demo" data-testid="feedback-demo">
			<label htmlFor={id}>Estado demonstrado</label>
			<select
				id={id}
				value={state}
				onChange={(event) => setState(event.target.value)}
			>
				<option value="empty">Vazio</option>
				<option value="loading">Carregando</option>
				<option value="error">Erro</option>
			</select>
			<div className="docs-demo-stage">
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
