import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { demoOrigin, ProductApps } from "../content/product-apps";
import { AppIllustration } from "./AppCards/illustrations/AppIllustration";
import { useMotionPreference } from "./BrandMotion/useMotionPreference";

const Illustrations = {
	loja: {
		title: "Loja",
		role: "Solicitar retorno",
		description: "Do balcão à rua, peça um retorno e acompanhe a conversa.",
		action: "Abrir painel da loja",
	},
	entregador: {
		title: "Entregador",
		role: "Responder ao contato",
		description: "A loja chamou. Veja o contexto e faça a conversa acontecer.",
		action: "Abrir app do entregador",
	},
	admin: {
		title: "Operação",
		role: "Acompanhar a operação",
		description:
			"Acompanhe cada chamado, do primeiro contato à conversa confirmada.",
		action: "Abrir painel de operação",
	},
};
function AppCards() {
	const reduced = useMotionPreference();
	return (
		<section
			className="app-cards grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6"
			aria-label="Explore os três apps do Chama"
		>
			{ProductApps.map((app, index) => {
				const item = Illustrations[app.key];
				return (
					<motion.a
						key={app.key}
						data-app={app.key}
						href={demoOrigin(app)}
						target="_blank"
						rel="noreferrer"
						aria-label={`${item.action} (abre em nova aba)`}
						variants={{
							enter: { opacity: 0, y: reduced ? 0 : 10 },
							visible: { opacity: 1, y: 0 },
						}}
						whileHover={reduced ? undefined : { y: -4 }}
						whileTap={reduced ? undefined : { scale: 0.99 }}
						transition={{
							duration: reduced ? 0 : 0.24,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="app-card group/app flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground no-underline transition-colors duration-200 hover:border-muted-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
					>
						<div className="flex items-center justify-between gap-3 px-6 pt-5 text-xs text-muted-foreground">
							<span>{item.role}</span>
							<span className="font-display tabular-nums">0{index + 1}</span>
						</div>
						<div
							className="app-card-art mx-auto my-4 grid aspect-square max-h-64 w-full max-w-64 place-items-center px-4"
							aria-hidden="true"
						>
							<AppIllustration app={app.key} />
						</div>
						<div className="app-card-copy flex-1 px-6 pb-6">
							<h2 className="themed:font-brand-heading themed:font-display font-display text-2xl font-medium leading-tight tracking-tight">
								{item.title}
							</h2>
							<p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">
								{item.description}
							</p>
						</div>
						<span className="app-card-action mx-6 flex min-h-16 items-center justify-between gap-3 border-t border-border py-4 text-[13px] font-semibold text-brand-link">
							<span>{item.action}</span>
							<span
								className="app-card-action-arrow grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition-colors group-hover/app:bg-primary/15 group-hover/app:text-brand-link motion-reduce:transition-none"
								aria-hidden="true"
							>
								<ArrowUpRightIcon size={18} />
							</span>
						</span>
					</motion.a>
				);
			})}
		</section>
	);
}
export { AppCards };
