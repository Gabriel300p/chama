import { Link } from "@tanstack/react-router";
import synthesis from "../../../../docs/definicao-chama/08-ia-sintese.md?url&no-inline";
import diary from "../../../../docs/definicao-chama/09-ia-diario.md?url&no-inline";
import integration from "../../../../docs/evidence/chama-shared-service/README.md?url&no-inline";
import { ProcessExamples } from "../content/process";
import { DocPage } from "../DocPage";

function ProcessPage() {
	return (
		<DocPage
			category="Engenharia / Processo"
			title="Construir com IA. Revisar com critério."
			description="Exemplos documentados de exploração, decisão humana e verificação. O processo ajuda a explicar a entrega; não substitui avaliação com quem usa."
			sections={[
				{
					id: "colaboracao",
					title: "O papel de cada parte",
					content: (
						<>
							<p>
								A IA apoiou a leitura do desafio, a exploração de alternativas,
								a implementação e as verificações técnicas. Gabriel definiu
								prioridades, rejeitou direções e refinou a experiência e a
								marca.
							</p>
							<p>
								As decisões precisam aparecer no produto e na documentação. Uma
								proposta produzida por IA passa por revisão; sua existência não
								comprova que funciona bem para o público.
							</p>
						</>
					),
				},
				{
					id: "iteracoes",
					title: "Três exemplos do processo",
					content: (
						<div className="process-records">
							{ProcessExamples.map((example) => (
								<section key={example.title}>
									<h3>{example.title}</h3>
									<dl>
										<dt>Exploração e execução</dt>
										<dd>{example.proposal}</dd>
										<dt>Decisão e revisão</dt>
										<dd>{example.judgment}</dd>
										<dt>O que ficou</dt>
										<dd>{example.result}</dd>
									</dl>
									<p className="docs-note">{example.source}</p>
								</section>
							))}
						</div>
					),
				},
				{
					id: "evolucao",
					title: "As decisões aparecem na tela",
					content: (
						<>
							<p>
								O Entregador passou por explorações, uma direção retomada e
								refinamentos de gesto, confirmação e leitura. Sete marcos
								conectam as mudanças aos motivos; o arquivo preserva 26
								revisões.
							</p>
							<p>
								<Link to="/design/evolution/entregador">
									Percorrer a evolução do Entregador →
								</Link>
							</p>
						</>
					),
				},
				{
					id: "verificacao",
					title: "Do código à evidência",
					content: (
						<>
							<p>
								A implementação separa apps, UI, assets, dados, domínio e o
								serviço em memória. A revisão inclui checks do código, fluxos no
								navegador, acessibilidade e conferência dos arquivos publicados.
							</p>
							<p>
								O fluxo compartilhado foi verificado em contextos de navegador
								independentes por HTTPS. Os registros identificam revisão e
								cenários; não são pesquisa com usuários nem uma medição de
								impacto operacional.
							</p>
							<p>
								<Link to="/engineering/architecture">
									Consultar arquitetura
								</Link>{" "}
								· <Link to="/product/delivery">Conferir entrega e limites</Link>
							</p>
						</>
					),
				},
				{
					id: "registros",
					title: "Registros e seus períodos",
					content: (
						<>
							<p>
								O diário e a síntese abaixo pertencem à definição inicial do
								produto, em 15/11/2026. Descrevem aquele momento e preservam
								decisões e pendências históricas. A marca e a implementação
								evoluíram depois.
							</p>
							<ul>
								<li>
									<a href={synthesis} download>
										Síntese de IA da definição inicial · Markdown
									</a>
								</li>
								<li>
									<a href={diary} download>
										Diário seletivo de entradas e iterações · Markdown
									</a>
								</li>
								<li>
									<a href={integration} download>
										Evidências da integração de 16/11/2026 · Markdown
									</a>
								</li>
							</ul>
							<p>
								Não foi reconstruída uma transcrição completa dos prompts. Os
								exemplos desta página são uma síntese dos registros disponíveis.
							</p>
						</>
					),
				},
			]}
		/>
	);
}
export { ProcessPage };
