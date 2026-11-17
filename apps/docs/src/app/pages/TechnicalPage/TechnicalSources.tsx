import { Link } from "@tanstack/react-router";
import aiSynthesis from "../../../../../../docs/definicao-chama/08-ia-sintese.md?url&no-inline";
import aiDiary from "../../../../../../docs/definicao-chama/09-ia-diario.md?url&no-inline";
import aiReview from "../../../../../../docs/definicao-chama/10-revisao-entrega.md?url&no-inline";
import reviewDownload from "../../../../../../docs/engineering/review.md?url&no-inline";
import Sources from "../../../../../../docs/engineering/sources.json";
import sourceDownload from "../../../../../../docs/engineering/sources.json?url&no-inline";
import { ProcessExamples } from "../../../shared/content/process";

const ApiSources = [
	["Servidor HTTP e SSE", "apps/api/src/server.ts"],
	["Store e idempotência", "packages/mock/src/store.ts"],
	["Schemas de contato", "packages/transport/src/protocol.ts"],
	["Schemas e contratos de push", "packages/domain/src/push.ts"],
	["Envio e lembretes", "apps/api/src/push/hub.ts"],
	["Handoff de memória", "apps/api/src/startup-snapshot.ts"],
] as const;

function TechnicalSources({
	kind,
}: {
	kind: "architecture" | "technologies" | "ai";
}) {
	const api = Sources.sources.find((source) => source.id === "api");
	return (
		<div>
			<p>
				<a href={reviewDownload} download>
					Baixar parecer técnico e verificações · Markdown
				</a>
			</p>
			<p>
				Observação registrada em{" "}
				<time dateTime={Sources.checkedAt}>
					{new Date(Sources.checkedAt).toLocaleString("pt-BR", {
						timeZone: "UTC",
					})}{" "}
					UTC
				</time>
				. As fontes são fixadas por revisão; o repositório pode exigir acesso.
				Os downloads desta página permanecem disponíveis na Central.
			</p>
			<section
				className={
					"diagram-table mt-5 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-(--docs-focus) focus-visible:outline-offset-3 overflow-auto max-w-full [&_table]:w-full [&_table]:min-w-162.5 [&_table]:border-collapse [&_table]:text-size-sm [&_:is(th,_td)]:p-3.5 [&_:is(th,_td)]:border [&_:is(th,_td)]:border-solid [&_:is(th,_td)]:border-(--border) [&_:is(th,_td)]:align-top [&_:is(th,_td)]:text-left [&_th]:bg-(--secondary) rounded-lg"
				}
				aria-label="Revisões examinadas por componente"
				// biome-ignore lint/a11y/noNoninteractiveTabindex: the table scrolls horizontally and needs keyboard access.
				tabIndex={0}
			>
				<table>
					<thead>
						<tr>
							<th scope="col">Componente</th>
							<th scope="col">Revisão e vínculo</th>
						</tr>
					</thead>
					<tbody>
						{Sources.sources.map((source) => (
							<tr key={source.id}>
								<th scope="row">{source.label}</th>
								<td>
									<a href={`${Sources.repository}/tree/${source.revision}`}>
										<code>{source.revision.slice(0, 12)}</code> ↗
									</a>
									<p className="mt-2 text-xs text-muted-foreground">
										{"binding" in source
											? source.binding
											: "Identidade observada no release.json do destino público."}
									</p>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>
			<p className={"docs-note mt-4 text-size-sm text-(--muted-foreground)"}>
				A linha da Central registra a base observada antes desta atualização. A
				revisão documental publicada está no release.json atual. /api/health não
				fornece hash de código: o vínculo da API usa a unit ativa, a árvore de
				fonte e os registros de publicação. Isso não transforma a resposta de
				saúde em atestado de versão.
			</p>
			<p>
				<a href="/release.json">
					Consultar a identidade desta publicação · JSON
				</a>
			</p>
			{kind === "architecture" && api ? (
				<ul className="mt-5">
					{ApiSources.map(([label, path]) => (
						<li key={path}>
							<a href={`${Sources.repository}/blob/${api.revision}/${path}`}>
								{label} ↗
							</a>
						</li>
					))}
				</ul>
			) : null}
			{kind === "ai" ? (
				<>
					<h3 className="themed:font-brand-heading themed:font-display mt-8 font-display text-lg">
						Registros do processo
					</h3>
					<ul>
						<li>
							<a href={aiSynthesis} download>
								Síntese da definição inicial · Markdown
							</a>
						</li>
						<li>
							<a href={aiDiary} download>
								Diário seletivo · Markdown
							</a>
						</li>
						<li>
							<a href={aiReview} download>
								Revisão independente e seus limites · Markdown
							</a>
						</li>
					</ul>
					<details className="mt-5">
						<summary className="cursor-pointer py-2">
							Três exemplos documentados de decisão
						</summary>
						{ProcessExamples.map((example) => (
							<div key={example.title} className="mt-5">
								<h3 className="themed:font-brand-heading themed:font-display font-semibold">
									{example.title}
								</h3>
								<p>{example.proposal}</p>
								<p>{example.judgment}</p>
								<p>{example.result}</p>
								<p
									className={"docs-note text-size-sm text-(--muted-foreground)"}
								>
									{example.source}
								</p>
							</div>
						))}
					</details>
				</>
			) : null}
			<p className="mt-5">
				<a href={sourceDownload} download>
					Baixar proveniência da conferência · JSON
				</a>
			</p>
			<p className="mt-5">
				<Link to="/engineering/architecture">Arquitetura</Link> ·{" "}
				<Link to="/engineering/technologies">Tecnologias</Link> ·{" "}
				<Link to="/engineering/process">Inteligência artificial</Link> ·{" "}
				<Link to="/product/delivery">Versão atual</Link>
			</p>
		</div>
	);
}
export { TechnicalSources };
