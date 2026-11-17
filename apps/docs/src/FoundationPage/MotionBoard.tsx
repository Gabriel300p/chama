import { ArrowRight, CheckCircle, Clock, Play } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useMotionPreference } from "../BrandMotion/useMotionPreference";

export function MotionBoard() {
	const [confirmed, setConfirmed] = useState(false);
	const reduced = useMotionPreference();
	return (
		<div className="overflow-hidden rounded-2xl border border-border sm:rounded-3xl">
			<div className="grid items-center gap-8 bg-identity-teal p-6 text-identity-cream sm:p-10 lg:grid-cols-2">
				<div>
					<p className="text-xs font-semibold uppercase tracking-widest">
						Continuidade / Demonstração
					</p>
					<p className="my-6 font-display text-4xl leading-tight sm:text-5xl">
						O contexto fica.
						<br />O estado muda.
					</p>
					<p className="max-w-sm text-sm leading-relaxed">
						Uma troca curta ajuda a acompanhar a mudança, preservando o pedido e
						a mensagem.
					</p>
				</div>
				<div className="rounded-2xl bg-identity-cream p-6 text-identity-navy sm:p-8">
					<p className="text-xs font-semibold uppercase tracking-widest">
						Pedido 1042 / Exemplo
					</p>
					<p className="mt-6 font-display text-2xl">Z Deli chamou.</p>
					<p className="mt-3 text-sm leading-relaxed">
						Pode me ligar para combinar a entrada lateral?
					</p>
					<div className="mt-8 min-h-12" aria-live="polite" aria-atomic="true">
						<motion.div
							key={String(confirmed)}
							initial={reduced ? false : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								duration: reduced ? 0 : 0.24,
								ease: [0.22, 1, 0.36, 1],
							}}
							className="flex items-center gap-3 text-sm font-semibold"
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
			</div>
			<div className="flex flex-wrap items-center justify-between gap-4 bg-card p-5 sm:px-10">
				<p className="max-w-md text-xs leading-relaxed text-muted-foreground">
					{reduced
						? "Movimento reduzido ativo: a troca é imediata."
						: "Animação acionada por você. Sem repetição automática."}{" "}
					Esta demonstração não altera pedidos.
				</p>
				<button
					type="button"
					onClick={() => setConfirmed((value) => !value)}
					className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-border bg-secondary px-5 text-sm font-semibold transition-colors hover:bg-card motion-reduce:transition-none"
				>
					<Play aria-hidden="true" />
					{confirmed ? "Reproduzir retorno à espera" : "Reproduzir confirmação"}
					<ArrowRight aria-hidden="true" />
				</button>
			</div>
		</div>
	);
}
