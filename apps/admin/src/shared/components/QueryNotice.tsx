import { Button } from "@chama/ui/primitives";
import { WarningCircleIcon } from "@phosphor-icons/react";

function QueryNotice({
	loading,
	error,
	hasData,
	retry,
}: {
	loading: boolean;
	error: boolean;
	hasData: boolean;
	retry: () => void;
}) {
	if (loading)
		return (
			<div
				className={
					"p-6 min-h-57.5 text-(--muted-foreground) text-size-sm loading-state space-y-5 rounded-2xl bg-card"
				}
				aria-busy="true"
				aria-live="polite"
			>
				<p>Carregando contatos…</p>
				{[1, 2, 3].map((key) => (
					<div
						key={key}
						className="h-12 animate-pulse rounded-lg bg-secondary motion-reduce:animate-none"
					/>
				))}
			</div>
		);
	if (error)
		return (
			<div
				role="alert"
				className="flex flex-wrap items-center gap-4 rounded-2xl bg-card p-6"
			>
				<WarningCircleIcon className="size-6 shrink-0 text-destructive" />
				<div className="flex-1">
					<h2 className="themed:font-brand-heading themed:font-display text-base">
						{hasData
							? "Não conseguimos atualizar os contatos"
							: "Não conseguimos carregar os contatos"}
					</h2>
					<p className="mt-1 text-sm text-muted-foreground">
						{hasData
							? "Os últimos dados recebidos continuam visíveis. Tente atualizar novamente."
							: "Tente novamente para consultar os contatos da operação."}
					</p>
				</div>
				<Button variant="outline" className="min-h-12" onClick={retry}>
					Tentar novamente
				</Button>
			</div>
		);
	return null;
}
export { QueryNotice };
