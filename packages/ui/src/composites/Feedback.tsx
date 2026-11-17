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
			<div
				className={
					"p-6 min-h-57.5 text-(--muted-foreground) text-size-sm loading-state"
				}
				aria-live="polite"
				aria-busy="true"
			>
				<span>Carregando contatos…</span>
				<div
					className={
						"h-11 bg-[#e8ecf0] rounded-lg mt-4 animate-[pulse_1.5s_ease-in-out_infinite] skeleton themed:bg-(--secondary)"
					}
				/>
				<div
					className={
						"h-11 bg-[#e8ecf0] rounded-lg mt-4 animate-[pulse_1.5s_ease-in-out_infinite] skeleton themed:bg-(--secondary)"
					}
				/>
				<div
					className={
						"h-11 bg-[#e8ecf0] rounded-lg mt-4 animate-[pulse_1.5s_ease-in-out_infinite] skeleton themed:bg-(--secondary)"
					}
				/>
			</div>
		);
	const Icon = error ? WarningCircleIcon : TrayIcon;
	return (
		<div
			className={
				'py-8 px-4 text-center text-(--muted-foreground) [&_>_svg]:mt-0 [&_>_svg]:mx-auto [&_>_svg]:mb-4 [&_>_svg]:text-[#687487] [&_h3]:text-(--foreground) [&_h3]:mb-2 [&_p]:text-size-sm [&_p]:max-w-[34ch] [&_p]:mx-auto [&_[data-slot="button"]]:mt-5 feedback themed:[&[role="alert"]]:text-(--chama-ui-error) themed:[&_h3]:text-inherit themed:[&_p]:text-(--muted-foreground)'
			}
			role={error ? "alert" : undefined}
		>
			<Icon size={32} />
			<h3 className="themed:font-brand-heading themed:font-display">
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
