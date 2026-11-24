import { DocumentContent } from "../../../shared/components/DocumentContent/DocumentContent";
import {
	InitialDocuments as Documents,
	InitialCommit,
	RepositoryUrl,
} from "../materials";

export function InitialDocuments() {
	return (
		<>
			<p className="mb-6">
				Estes documentos reorganizam o briefing em uma especificação de
				trabalho. Preservam hipóteses, pendências e o estado do projeto em
				12/11. As regras vigentes estão em <a href="/rules">Regras canônicas</a>
				.
			</p>
			<div className="divide-y divide-border">
				{Documents.map((document) => (
					<details
						key={document.id}
						id={`original-${document.id}`}
						className="py-3 scroll-mt-28"
					>
						<summary className="min-h-12 cursor-pointer rounded-lg py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
							{document.title}
						</summary>
						<p className="mb-4 mt-2 text-sm text-muted-foreground">
							{document.description}
						</p>
						<div className="mb-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
							<a
								href={document.url}
								download={document.sourcePath.split("/").at(-1)}
							>
								Baixar {document.title} · Markdown
							</a>
							<a
								href={`${RepositoryUrl}/blob/${InitialCommit}/${document.sourcePath}`}
							>
								Ver arquivo no commit original ↗
							</a>
						</div>
						<div className="rounded-xl bg-card p-5 sm:p-6">
							<DocumentContent markdown={document.markdown} />
						</div>
					</details>
				))}
			</div>
		</>
	);
}
