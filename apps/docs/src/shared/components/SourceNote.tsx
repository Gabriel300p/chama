import migrationNote from "../../../../../docs/entrega-chama/portal-notion.md?url";

function SourceNote({
	id,
	label,
	revision,
}: {
	id: string;
	label: string;
	revision: string;
}) {
	return (
		<div
			className={
				"docs-source mt-8 pt-6 border-t [border-top-style:solid] border-t-(--border) text-size-label text-(--muted-foreground) [&_p]:my-3 [&_p]:mx-0"
			}
		>
			<span
				className={
					"docs-eyebrow text-(--central-editorial) text-size-xs font-bold tracking-[0.06em] leading-[1.6] mb-4"
				}
			>
				Origem e revisão
			</span>
			<p>
				{revision}. Conteúdo adaptado para leitura na web a partir de{" "}
				<a href={`https://app.notion.com/p/${id}`}>{label} no Notion ↗</a>.
			</p>
			<p>
				A manutenção desta central passa a acontecer no repositório. Os
				originais preservam sua revisão; adaptação editorial não significa
				aprovação adicional de requisitos.
			</p>
			<a href={migrationNote} download>
				Consultar fontes e registro de migração ↗
			</a>
		</div>
	);
}
export { SourceNote };
