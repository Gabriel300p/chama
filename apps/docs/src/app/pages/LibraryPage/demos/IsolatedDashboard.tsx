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
				<aside className="docs-sample-sidebar">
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
				<header className="docs-sample-topbar">
					<span>Operação demonstrativa</span>
					<span>Dados fictícios</span>
				</header>
			}
			mobileNavigation={
				<nav
					className="docs-sample-mobile"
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
			mainClassName="docs-sample-main"
		>
			<h1>{active}</h1>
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
