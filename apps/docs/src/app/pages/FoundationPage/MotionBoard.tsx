import { CheckCircle, Clock, Play } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useMotionPreference } from "../../../shared/components/BrandMotion/useMotionPreference";

export function MotionBoard() {
	const [confirmed, setConfirmed] = useState(false);
	const reduced = useMotionPreference();
	return (
		<div className="overflow-hidden rounded-xl border border-border bg-card">
			<div className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
				<div className="p-5">
					<p className="text-xs text-muted-foreground">Duração</p>
					<p className="mt-3 font-mono text-2xl">240 ms</p>
				</div>
				<div className="p-5">
					<p className="text-xs text-muted-foreground">Deslocamento</p>
					<p className="mt-3 font-mono text-2xl">8 px</p>
				</div>
				<div className="p-5">
					<p className="text-xs text-muted-foreground">Opacidade</p>
					<p className="mt-3 font-mono text-2xl">0 → 1</p>
				</div>
			</div>
			<div className="border-y border-border bg-background p-6 sm:p-10">
				<p className="mb-8 text-xs text-muted-foreground">
					Amostra / mudança de estado
				</p>
				<div
					className="flex min-h-32 items-center justify-center rounded-lg border border-border bg-card p-5"
					aria-live="polite"
					aria-atomic="true"
				>
					<motion.div
						key={String(confirmed)}
						initial={reduced ? false : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: reduced ? 0 : 0.24,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="flex flex-wrap items-center justify-center gap-3 text-base font-semibold"
						data-motion-state={confirmed ? "confirmed" : "pending"}
					>
						{confirmed ? (
							<CheckCircle size={24} aria-hidden="true" />
						) : (
							<Clock size={24} aria-hidden="true" />
						)}
						{confirmed ? "Conversa confirmada" : "Aguardando retorno"}
					</motion.div>
				</div>
			</div>
			<div className="flex flex-wrap items-center justify-between gap-4 p-5">
				<p className="text-xs text-muted-foreground">
					{reduced
						? "Movimento reduzido ativo: troca imediata."
						: "Reprodução manual, sem repetição automática."}
				</p>
				<button
					type="button"
					onClick={() => setConfirmed((value) => !value)}
					className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-border bg-secondary px-5 text-sm font-semibold transition-colors hover:bg-card motion-reduce:transition-none"
				>
					<Play aria-hidden="true" />
					{confirmed ? "Reproduzir retorno à espera" : "Reproduzir confirmação"}
				</button>
			</div>
		</div>
	);
}
