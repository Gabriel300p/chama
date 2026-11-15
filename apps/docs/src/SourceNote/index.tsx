import migrationNote from "../../../../docs/entrega-chama/portal-notion.md?url";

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
		<div className="docs-source">
			<span className="docs-eyebrow">Origem e revisão</span>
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
