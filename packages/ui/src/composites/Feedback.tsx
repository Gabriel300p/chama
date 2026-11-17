import { TrayIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { Button } from "../primitives/Button/Button";

function Feedback({
	loading,
	error,
	empty,
	retry,
}: {
	loading?: boolean;
	error?: boolean;
	empty?: string;
	retry?: () => void;
}) {
	if (loading)
		return (
			<div className="loading-state" aria-live="polite" aria-busy="true">
				<span>Carregando contatos…</span>
				<div className="skeleton" />
				<div className="skeleton" />
				<div className="skeleton" />
			</div>
		);
	const Icon = error ? WarningCircleIcon : TrayIcon;
	return (
		<div className="feedback" role={error ? "alert" : undefined}>
			<Icon size={32} />
			<h3>
				{error
					? "Não conseguimos atualizar os contatos"
					: (empty ?? "Nenhum contato por aqui")}
			</h3>
			<p>
				{error
					? "Tente novamente. Seus dados continuam aqui."
					: "As solicitações aparecerão aqui quando forem enviadas."}
			</p>
			{error && retry && (
				<Button variant="outline" onClick={retry}>
					Tentar novamente
				</Button>
			)}
		</div>
	);
}
export { Feedback };
