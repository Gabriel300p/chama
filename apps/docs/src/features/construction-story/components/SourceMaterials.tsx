import briefingUrl from "../../../../../../docs/presentation/desafio-wefit-original.pdf?url&no-inline";
import { InitialCommit, RepositoryUrl } from "../materials";

export function SourceMaterials() {
	return (
		<div className="grid gap-5 sm:grid-cols-2">
			<article className="min-w-0 rounded-xl bg-card p-6">
				<p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
					01 / A demanda recebida
				</p>
				<h3 className="font-display text-xl font-semibold">O PDF original</h3>
				<p className="mt-3 text-sm text-muted-foreground">
					As oito páginas do teste prático, com contexto, regras, escopo e
					orientação para apresentar.
				</p>
				<a
					href={briefingUrl}
					target="_blank"
					rel="noreferrer"
					className="mt-5 inline-flex min-h-12 items-center rounded-lg font-semibold"
					aria-label="Abrir PDF original em nova aba"
				>
					Abrir PDF original ↗
				</a>
				<div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
					<a href={briefingUrl} download="desafio-wefit-original.pdf">
						Baixar PDF
					</a>
					<a href="https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view">
						Fonte no Drive
					</a>
				</div>
			</article>
			<article className="min-w-0 rounded-xl bg-card p-6">
				<p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
					02 / O contexto organizado
				</p>
				<h3 className="font-display text-xl font-semibold">
					Os primeiros documentos
				</h3>
				<p className="mt-3 text-sm text-muted-foreground">
					Cinco arquivos Markdown de 12/11. Versões recuperadas do Git, com o
					conteúdo exato de antes da primeira implementação.
				</p>
				<a
					href="#documentos-iniciais"
					className="mt-5 inline-flex min-h-12 items-center rounded-lg font-semibold"
				>
					Ler os documentos iniciais ↓
				</a>
				<p className="mt-2 text-sm">
					<a href={`${RepositoryUrl}/commit/${InitialCommit}`}>
						Ver commit ad15a2f
					</a>
				</p>
			</article>
		</div>
	);
}
