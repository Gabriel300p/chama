import { Link } from "@tanstack/react-router";
import { ProcessExamples } from "../../content/process";

function Construction() {
	return (
		<>
			<section
				className="docs-callout"
				aria-labelledby="construction-evolution-title"
			>
				<h2 id="construction-evolution-title">
					Voltar também faz parte de evoluir.
				</h2>
				<p>
					Uma composição do Entregador foi rejeitada; o carrossel voltou e
					ganhou refinamentos de gesto, confirmação e notificações. A evolução
					mostra o critério de Gabriel nas escolhas, não uma sequência
					automática de acertos da IA.
				</p>
				<Link
					className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
					to="/design/evolution/entregador"
				>
					Sete marcos. 27 revisões. Entender a evolução →
				</Link>
			</section>
			<div className="process-examples">
				{ProcessExamples.map((example, index) => (
					<section key={example.title}>
						<span className="presentation-index">0{index + 1}</span>
						<h2>{example.title}</h2>
						<dl>
							<dt>IA na construção</dt>
							<dd>{example.proposal}</dd>
							<dt>Critério e revisão</dt>
							<dd>{example.judgment}</dd>
							<dt>Resultado observável</dt>
							<dd>{example.result}</dd>
						</dl>
						<p className="docs-note">{example.source}</p>
					</section>
				))}
			</div>
			<div className="presentation-architecture">
				<span>Apps / experiências</span>
				<span aria-hidden="true">→</span>
				<span>Dados / contratos</span>
				<span aria-hidden="true">→</span>
				<span>API / memória</span>
			</div>
			<p className="presentation-bottom-note">
				UI e assets são compartilhados. Regras e transporte têm
				responsabilidades próprias. A IA participa da execução; aprovação e
				evidência continuam necessárias.
			</p>
			<Link
				className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
				to="/engineering/process"
			>
				Ver registros do processo e fontes →
			</Link>
		</>
	);
}
export { Construction };
