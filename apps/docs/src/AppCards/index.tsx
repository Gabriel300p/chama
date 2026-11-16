import courier from "@chama/assets/illustrations/apps/entregador-v1.png";
import store from "@chama/assets/illustrations/apps/loja-v2.png";
import operation from "@chama/assets/illustrations/apps/operacao-v2.png";
import { motion, useReducedMotion } from "framer-motion";
import { demoOrigin, ProductApps } from "../content/presentation";
import { actionTransition } from "../motion";

const Illustrations = {
	loja: {
		image: store,
		title: "Loja",
		description: "Do balcão à rua, peça um retorno e acompanhe a conversa.",
		action: "Abrir painel da loja",
	},
	entregador: {
		image: courier,
		title: "Entregador",
		description: "A loja chamou. Veja o contexto e faça a conversa acontecer.",
		action: "Abrir app do entregador",
	},
	admin: {
		image: operation,
		title: "Operação",
		description:
			"Acompanhe cada chamado, do primeiro contato à conversa confirmada.",
		action: "Abrir painel de operação",
	},
};

function AppCards() {
	const reduced = useReducedMotion();
	return (
		<section
			className="app-cards grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6 lg:max-[1100px]:gap-4"
			aria-label="Explore os três apps do Chama"
		>
			{ProductApps.map((app) => {
				const item = Illustrations[app.key];
				return (
					<motion.a
						className="app-card group/app flex min-w-0 flex-col rounded-lg bg-card p-6 text-foreground no-underline transition-colors duration-160 ease-action hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:max-[1100px]:px-4 lg:max-[1100px]:py-5 motion-reduce:transition-none"
						data-app={app.key}
						key={app.key}
						href={demoOrigin(app)}
						target="_blank"
						rel="noreferrer"
						aria-label={`${item.action} (abre em nova aba)`}
						whileHover={reduced ? undefined : { y: -2 }}
						whileTap={reduced ? undefined : { scale: 0.99 }}
						transition={actionTransition}
					>
						<div
							className="app-card-art mb-6 grid aspect-square max-h-62.5 place-items-center max-lg:mx-auto max-lg:w-full max-lg:max-w-67.5"
							aria-hidden="true"
						>
							<img
								className="h-full min-h-0 w-full object-contain"
								src={item.image}
								width="1254"
								height="1254"
								alt=""
								decoding="async"
							/>
						</div>
						<div className="app-card-copy mb-7">
							{/* Local override for the existing unlayered brand heading weight. */}
							<h2 className="mb-3 font-display text-app-title font-medium! [font-optical-sizing:none] [font-variation-settings:'opsz'_24]">
								{item.title}
							</h2>
							<p className="max-w-[28ch] text-sm leading-[1.65] text-muted-foreground">
								{item.description}
							</p>
						</div>
						<span className="app-card-action mt-auto flex min-h-16 items-center justify-between gap-3 rounded-xl border-0 bg-app-action px-3.5 py-3 text-[13px] leading-normal font-semibold text-brand-link shadow-app-action transition-shadow duration-160 ease-action group-hover/app:shadow-app-action-active group-focus-visible/app:shadow-app-action-active lg:max-[1100px]:gap-2 lg:max-[1100px]:px-2.5 motion-reduce:transition-none">
							<span>{item.action}</span>
							<span
								className="app-card-action-arrow shrink-0 text-xl font-normal transition-transform duration-160 ease-action motion-safe:group-hover/app:translate-x-0.5 motion-safe:group-hover/app:-translate-y-0.5 motion-safe:group-focus-visible/app:translate-x-0.5 motion-safe:group-focus-visible/app:-translate-y-0.5 motion-reduce:transition-none"
								aria-hidden="true"
							>
								↗
							</span>
						</span>
					</motion.a>
				);
			})}
		</section>
	);
}
export { AppCards };
