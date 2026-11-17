import recoveryArt from "../../../assets/reconnecting.webp";
import type { RecoveryProps } from "./types";
export function RecoveryState({
	phase,
	retry,
	pending,
	headingId = "empty-heading",
}: RecoveryProps) {
	const expired = phase === "expired";
	return (
		<section className="courier-recovery-state" aria-labelledby={headingId}>
			<img
				src={recoveryArt}
				width={240}
				height={240}
				alt=""
				decoding="async"
				onError={(event) => {
					event.currentTarget.hidden = true;
				}}
			/>
			<h1 id={headingId} tabIndex={-1}>
				{expired ? "Vamos começar de novo?" : "A conexão deu uma pausa."}
			</h1>
			<p>
				{expired
					? "Esta demonstração terminou. Abra um convite atual para ver suas conversas."
					: "Estamos tentando atualizar suas conversas. Assim que a conexão voltar, seguimos por aqui."}
			</p>
			{!expired && (
				<button type="button" onClick={retry} disabled={pending}>
					{pending ? "Atualizando…" : "Tentar novamente"}
				</button>
			)}
		</section>
	);
}
