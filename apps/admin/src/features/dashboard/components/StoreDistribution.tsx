import { motion, useReducedMotion } from "framer-motion";
import { EntityLink } from "../../../shared/components/EntityLink";
import type { StoreSummary } from "../models/dashboard";
import { DashboardEmptyState } from "./DashboardEmptyState";

function StoreDistribution({
	stores,
	total,
}: {
	stores: StoreSummary[];
	total: number;
}) {
	const reduced = useReducedMotion();
	return (
		<section
			aria-labelledby="stores-heading"
			className="h-full min-w-0 rounded-2xl border border-border/60 bg-card p-5 sm:p-6"
		>
			<h2
				id="stores-heading"
				className="themed:font-brand-heading themed:font-display font-display text-lg font-semibold"
			>
				Solicitações por loja
			</h2>
			<p className="mt-2 text-xs text-muted-foreground">
				Participação no período.
			</p>
			{stores.length ? (
				<ul className="mt-5 space-y-5">
					{stores.map((store) => (
						<li key={store.id}>
							<div className="mb-2 flex min-w-0 items-center justify-between gap-2 text-xs">
								<EntityLink
									compact
									kind="stores"
									id={store.id}
									name={store.name}
									className="min-h-8 min-w-0 flex-1 sm:min-h-8"
								>
									<span className="truncate">{store.name}</span>
								</EntityLink>
								<span className="shrink-0 whitespace-nowrap text-[10px] tabular-nums text-muted-foreground sm:text-[11px]">
									{Math.round((store.count / total) * 100)}% do volume ·{" "}
									{store.confirmed}{" "}
									{store.confirmed === 1
										? "retorno informado"
										: "retornos informados"}
								</span>
							</div>
							<svg
								viewBox="0 0 100 2"
								role="img"
								aria-label={`${store.name}: ${store.count} solicitações, ${Math.round((store.count / total) * 100)}% do volume`}
								preserveAspectRatio="none"
								className="block h-2 w-full overflow-visible"
							>
								<rect
									width="100"
									height="2"
									rx="1"
									className="fill-secondary"
								/>
								<motion.rect
									initial={reduced ? false : { width: 0 }}
									animate={{ width: (store.count / total) * 100 }}
									transition={{
										duration: reduced ? 0 : 0.55,
										ease: [0.22, 1, 0.36, 1],
									}}
									height="2"
									rx="1"
									className="fill-primary"
								/>
							</svg>
						</li>
					))}
				</ul>
			) : (
				<DashboardEmptyState
					illustration="store"
					title="Nenhuma solicitação no período."
					description="A participação de cada loja aparece assim que houver pedidos."
				/>
			)}
		</section>
	);
}
export { StoreDistribution };
