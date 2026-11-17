import recoveryArt from "@chama/assets/courier/reconnecting.webp";
import type { RecoveryProps } from "./types";
export function RecoveryState({
	phase,
	retry,
	pending,
	headingId = "empty-heading",
}: RecoveryProps) {
	const expired = phase === "expired";
	return (
		<section
			className={
				"courier-recovery-state min-h-105 pt-11 px-6 pb-13 text-center [&_img]:mt-0 [&_img]:mx-auto [&_img]:mb-5 [&_img]:object-contain [&_img[hidden]]:hidden [&_h1]:font-[650] [&_h1]:text-size-[26px] [&_h1]:leading-[1.3] [&_h1]:font-[family-name:var(--font-display)] [&_h1]:text-(--text) [&_h1]:tracking-[-0.5px] [&_p]:max-w-[36ch] [&_p]:mt-3 [&_p]:mx-auto [&_p]:mb-0 [&_p]:text-(--muted) [&_p]:text-size-label [&_p]:leading-[1.7] [&_button]:min-h-12 [&_button]:mt-6 [&_button]:py-3 [&_button]:px-5 [&_button]:border-0 [&_button]:rounded-[14px] [&_button]:bg-(--surface-hover) [&_button]:text-[#dce8e1] [&_button]:font-semibold animate-[courier-recovery-enter_0.22s_ease_both] motion-reduce:animate-none"
			}
			aria-labelledby={headingId}
		>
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
			<h1
				className="max-760:text-size-2xl themed:font-brand-heading themed:font-display"
				id={headingId}
				tabIndex={-1}
			>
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
