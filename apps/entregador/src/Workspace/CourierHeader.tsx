import type { Participant } from "@chama/domain";
import type { ReactNode } from "react";
import { QrCode } from "../QrCode";
import { formatBrasiliaTime } from "../time";
export function CourierHeader({
	pair,
	shared,
	children,
}: {
	pair: Participant;
	shared: boolean;
	children: ReactNode;
}) {
	const hour = Number(formatBrasiliaTime(new Date().toISOString()).slice(0, 2));
	const greeting =
		hour >= 5 && hour < 12
			? "Bom dia"
			: hour < 18 && hour >= 12
				? "Boa tarde"
				: "Boa noite";
	const emoji =
		greeting === "Bom dia" ? "🌅" : greeting === "Boa tarde" ? "☀️" : "🌙";
	return (
		<header className="app-header">
			<div className="user-menu">
				<span className="user-name">
					{greeting}, <strong>{pair.courier.split(" ")[0]}</strong>
					<span className="greeting-emoji" aria-hidden="true">
						{emoji}
					</span>
				</span>
			</div>
			<div className="courier-header-actions">
				{shared && <QrCode key={pair.id} pair={pair} />}
				{children}
			</div>
		</header>
	);
}
