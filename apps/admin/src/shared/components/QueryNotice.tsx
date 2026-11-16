import { Button } from "@chama/ui/primitives";
import { WarningCircleIcon } from "@phosphor-icons/react";

function QueryNotice({
	loading,
	error,
	retry,
}: {
	loading: boolean;
	error: boolean;
	retry: () => void;
}) {
	if (loading)
		return (
			<div
				className="loading-state space-y-5 rounded-2xl bg-card"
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
					<h2 className="text-base">Não conseguimos atualizar os contatos</h2>
					<p className="mt-1 text-sm text-muted-foreground">
						Tente novamente. Seus dados continuam aqui.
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
