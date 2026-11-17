import { Brand } from "@chama/ui/brand";
import { Button } from "@chama/ui/button";
import { DashboardShell } from "@chama/ui/dashboard-shell";
import { MetricCard } from "@chama/ui/metric-card";

import { useState } from "react";

export function IsolatedDashboard() {
	const [active, setActive] = useState("Contatos");
	const items = ["Contatos", "Atividade"];
	return (
		<DashboardShell
			sidebar={
				<aside
					className={
						'docs-sample-sidebar w-42.5 py-6 px-4 bg-(--card) shrink-0 [&_nav]:flex [&_nav]:flex-col [&_nav]:items-stretch [&_nav]:mt-6 [&_nav]:gap-2 [&_[aria-pressed="true"]]:text-(--chama-ui-link) [&_[aria-pressed="true"]]:bg-(--secondary) max-650:hidden'
					}
				>
					<Brand variant="approved" />
					<nav aria-label="Navegação de exemplo">
						{items.map((item) => (
							<Button
								variant="ghost"
								type="button"
								key={item}
								aria-pressed={active === item}
								onClick={() => setActive(item)}
							>
								{item}
							</Button>
						))}
					</nav>
				</aside>
			}
			topBar={
				<header
					className={
						"docs-sample-topbar flex gap-4 justify-between p-5 text-size-xs bg-(--card) max-650:flex-col max-650:gap-1.5"
					}
				>
					<span>Operação demonstrativa</span>
					<span>Dados fictícios</span>
				</header>
			}
			mobileNavigation={
				<nav
					className={
						'docs-sample-mobile hidden [&_[aria-pressed="true"]]:text-(--chama-ui-link) [&_[aria-pressed="true"]]:bg-(--secondary) max-650:flex max-650:fixed max-650:inset-x-0 max-650:bottom-0 max-650:bg-(--card) max-650:p-2 max-650:gap-2'
					}
					aria-label="Navegação móvel de exemplo"
				>
					{items.map((item) => (
						<Button
							variant="ghost"
							type="button"
							key={item}
							aria-pressed={active === item}
							onClick={() => setActive(item)}
						>
							{item}
						</Button>
					))}
				</nav>
			}
			mainClassName={
				"docs-sample-main p-6 overflow-auto [&_>_p]:mt-4 [&_>_p]:mx-0 [&_>_p]:mb-6 max-650:pb-22.5"
			}
		>
			<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display">
				{active}
			</h1>
			<p>
				Estrutura demonstrativa. A navegação muda o conteúdo local, sem acessar
				dados dos apps.
			</p>
			<div aria-live="polite">
				<MetricCard
					label={
						active === "Contatos" ? "Contatos de exemplo" : "Eventos de exemplo"
					}
					value={active === "Contatos" ? "42" : "8"}
					caption="Sem dados de operação real"
				/>
			</div>
		</DashboardShell>
	);
}
