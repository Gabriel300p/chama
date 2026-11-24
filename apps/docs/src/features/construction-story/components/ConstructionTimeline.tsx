import story from "../../../../../../docs/presentation/story.json";
import { RepositoryUrl } from "../materials";

export function ConstructionTimeline() {
	return (
		<ol className="m-0 grid list-none gap-10 p-0">
			{story.steps.map((step, index) => (
				<li
					key={step.id}
					id={step.id}
					className="m-0 scroll-mt-28 border-l-2 border-border pl-5 sm:pl-7"
				>
					<p className="mb-3 text-sm font-semibold text-muted-foreground">
						{String(index + 1).padStart(2, "0")} / {step.date} / 2026
					</p>
					<h3 className="mb-4 font-display text-xl font-semibold text-editorial-foreground">
						{step.title}
					</h3>
					<p>{step.iDid}</p>
					<p className="mt-4 text-sm text-muted-foreground">
						<strong className="text-foreground">Apoio da IA. </strong>
						{step.aiDid}
					</p>
					<p className="mt-4">
						<strong>O que ficou demonstrável. </strong>
						{step.result}
					</p>
					<details className="mt-5 rounded-xl bg-card px-4 py-1 sm:px-5">
						<summary className="min-h-12 cursor-pointer rounded-lg py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
							Ver conversa e commit desta etapa
						</summary>
						<div className="pb-5 pt-2 text-sm">
							<p className="mb-3 text-xs text-muted-foreground">
								{step.conversation.kind} · {step.conversation.date}
							</p>
							<blockquote className="m-0 border-l-2 border-editorial pl-4 leading-relaxed">
								“{step.conversation.excerpt}”
							</blockquote>
							<p className="mt-5">
								<a href={`${RepositoryUrl}/commit/${step.commit}`}>
									{step.commit.slice(0, 7)} · {step.commitTitle} ↗
								</a>
							</p>
							<p className="mt-3 text-muted-foreground">{step.evidence}</p>
						</div>
					</details>
					{index === 0 && (
						<p className="mt-4 text-sm">
							<a href="#documentos-iniciais">
								Abrir as cinco versões iniciais ↓
							</a>
						</p>
					)}
				</li>
			))}
		</ol>
	);
}
