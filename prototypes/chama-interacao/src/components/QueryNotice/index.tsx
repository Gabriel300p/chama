import { Button } from "#/components/ui/button";

function QueryNotice({
	failed,
	hasPrevious,
	retry,
}: {
	failed: boolean;
	hasPrevious: boolean;
	retry: () => void;
}) {
	if (!failed) return null;
	return (
		<div className="notice" role="alert">
			<div>
				<strong>Não foi possível atualizar.</strong>
				<p>
					{hasPrevious
						? "Mostrando a última consulta. Os contatos podem ter mudado."
						: "Não conseguimos consultar os contatos. Tente novamente."}
				</p>
			</div>
			<Button variant="outline" onClick={retry}>
				Tentar novamente
			</Button>
		</div>
	);
}
export { QueryNotice };
